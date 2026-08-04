import { getAccessStatusByEmail, submitAccessRequest, trackClickEvent } from '../api/supabaseEvents';
import type { AccessTrigger, ApplicationFormValues, ApplicationStatus } from '../types/access';

const applicationStatusKey = 'hardy.application.status';
const applicationEmailKey = 'hardy.application.email';

export function getApplicationStatus(): ApplicationStatus {
  if (typeof window === 'undefined') {
    return 'idle';
  }

  const value = window.localStorage.getItem(applicationStatusKey);

  // localStorage 仅用于本轮前端体验闭环，不代表正式访问权限安全。
  if (value === 'pending' || value === 'approved' || value === 'rejected' || value === 'revoked') {
    return value;
  }

  return 'idle';
}

export function saveApplicationStatus(status: ApplicationStatus, email?: string) {
  if (typeof window === 'undefined') {
    return;
  }

  window.localStorage.setItem(applicationStatusKey, status);
  if (email) {
    window.localStorage.setItem(applicationEmailKey, email.trim().toLowerCase());
  }
}

export function getApplicationEmail() {
  if (typeof window === 'undefined') {
    return '';
  }

  return window.localStorage.getItem(applicationEmailKey) || '';
}

export async function submitApplication(values: ApplicationFormValues) {
  await trackClickEvent({
    eventName: 'access_request_submit',
    targetId: 'access-request-modal',
    targetLabel: '提交访问申请',
  }).catch(() => undefined);

  await submitAccessRequest({
    name: values.name,
    email: values.email,
  });

  saveApplicationStatus('pending', values.email);
}

export async function refreshApplicationStatus(email = getApplicationEmail()) {
  const remoteStatus = await getAccessStatusByEmail(email);

  if (!remoteStatus) {
    return getApplicationStatus();
  }

  if (remoteStatus === 'idle') {
    saveApplicationStatus('idle', email);
    return 'idle';
  }

  saveApplicationStatus(remoteStatus, email);
  return remoteStatus;
}

export async function trackRestrictedAccess(trigger: AccessTrigger, status: ApplicationStatus) {
  await trackClickEvent({
    eventName: `access_required_${status}`,
    targetId: trigger.triggerId,
    targetLabel: trigger.triggerLabel,
  }).catch(() => undefined);
}
