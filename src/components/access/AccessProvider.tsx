import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useSiteLanguage } from '../../context/SiteLanguage';
import { useToast } from '../../hooks/useToast';
import {
  getApplicationStatus,
  refreshApplicationStatus,
  saveApplicationStatus,
  trackRestrictedAccess,
} from '../../services/applicationService';
import type { AccessTrigger, ApplicationStatus } from '../../types/access';
import { AccessRequestModal } from './AccessRequestModal';

interface RequestAccessOptions extends AccessTrigger {
  onApproved?: () => void;
}

interface AccessContextValue {
  status: ApplicationStatus;
  openAccessModal: (trigger?: AccessTrigger) => void;
  requestAccess: (options: RequestAccessOptions) => Promise<void>;
}

const AccessContext = createContext<AccessContextValue | null>(null);

export function AccessProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<ApplicationStatus>(() => getApplicationStatus());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTrigger, setActiveTrigger] = useState<AccessTrigger | null>(null);
  const { showToast } = useToast();
  const { language } = useSiteLanguage();
  const closeAccessModal = useCallback(() => setIsModalOpen(false), []);

  const openAccessModal = useCallback((trigger?: AccessTrigger) => {
    setActiveTrigger(trigger || null);
    setIsModalOpen(true);
    void refreshApplicationStatus().then(setStatus).catch(() => undefined);
  }, []);

  useEffect(() => {
    // 页面启动时用本地保存邮箱同步一次远端权限，管理员撤销或删除后会在下次访问时生效。
    void refreshApplicationStatus()
      .then((nextStatus) => setStatus(nextStatus))
      .catch(() => undefined);
  }, []);

  const requestAccess = useCallback(
    async ({ triggerId, triggerLabel, onApproved }: RequestAccessOptions) => {
      const trigger = { triggerId, triggerLabel };
      const latestStatus = await refreshApplicationStatus().catch(() => status);

      if (latestStatus !== status) {
        setStatus(latestStatus);
      }

      if (latestStatus === 'approved') {
        trackRestrictedAccess(trigger, latestStatus);
        onApproved?.();
        return;
      }

      if (latestStatus === 'pending') {
        trackRestrictedAccess(trigger, latestStatus);
        showToast(language === 'zh' ? '申请已提交，我会尽快审核。' : 'Request submitted. It will be reviewed soon.', 'info');
        openAccessModal(trigger);
        return;
      }

      if (latestStatus === 'rejected' || latestStatus === 'revoked') {
        trackRestrictedAccess(trigger, latestStatus);
        openAccessModal(trigger);
        return;
      }

      trackRestrictedAccess(trigger, 'idle');
      openAccessModal(trigger);
    },
    [openAccessModal, showToast, status, language],
  );

  const handleSubmitted = useCallback(
    (email: string) => {
      saveApplicationStatus('pending', email);
      setStatus('pending');
      showToast(language === 'zh' ? '申请已提交，我会尽快审核。' : 'Request submitted. It will be reviewed soon.', 'success');
    },
    [showToast, language],
  );

  const handleRejectedResubmit = useCallback(() => {
    // 重新提交会把本地状态重置为空表单；真正状态仍以 Supabase 最新审核结果为准。
    saveApplicationStatus('idle');
    setStatus('idle');
  }, []);

  const value = useMemo(
    () => ({
      status,
      openAccessModal,
      requestAccess,
    }),
    [openAccessModal, requestAccess, status],
  );

  return (
    <AccessContext.Provider value={value}>
      {children}
      <AccessRequestModal
        isOpen={isModalOpen}
        status={status}
        trigger={activeTrigger}
        onClose={closeAccessModal}
        onSubmitted={handleSubmitted}
        onRejectedResubmit={handleRejectedResubmit}
      />
    </AccessContext.Provider>
  );
}

export function useAccessRequest() {
  const context = useContext(AccessContext);

  if (!context) {
    throw new Error('useAccessRequest 必须在 AccessProvider 内使用。');
  }

  return context;
}
