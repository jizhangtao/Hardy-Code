import { FormEvent, useEffect, useMemo, useState } from 'react';
import { accessConfig } from '../../data/accessConfig';
import { submitApplication } from '../../services/applicationService';
import type { AccessTrigger, ApplicationFormErrors, ApplicationFormValues, ApplicationStatus } from '../../types/access';
import { hasApplicationErrors, validateApplication } from '../../utils/validateApplication';
import { ApplicationStatus as ApplicationStatusBadge } from './ApplicationStatus';

interface AccessRequestModalProps {
  isOpen: boolean;
  status: ApplicationStatus;
  trigger?: AccessTrigger | null;
  onClose: () => void;
  onSubmitted: (email: string) => void;
  onRejectedResubmit: () => void;
}

const initialForm: ApplicationFormValues = {
  name: '',
  email: '',
};

export function AccessRequestModal({
  isOpen,
  status,
  trigger,
  onClose,
  onSubmitted,
  onRejectedResubmit,
}: AccessRequestModalProps) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState<ApplicationFormErrors>({});
  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const shouldShowForm = status === 'idle' || status === 'rejected' || status === 'revoked';
  const title = useMemo(() => {
    if (submitState === 'success') return accessConfig.successTitle;
    if (status === 'pending') return accessConfig.pendingTitle;
    if (status === 'rejected') return accessConfig.rejectedTitle;
    if (status === 'revoked') return accessConfig.revokedTitle;
    return accessConfig.modalTitle;
  }, [status, submitState]);

  const description = useMemo(() => {
    if (submitState === 'success') return accessConfig.successDescription;
    if (status === 'pending') return accessConfig.pendingDescription;
    if (status === 'rejected') return accessConfig.rejectedDescription;
    if (status === 'revoked') return accessConfig.revokedDescription;
    return accessConfig.modalDescription;
  }, [status, submitState]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && status === 'idle') {
      setSubmitState('idle');
      setErrors({});
    }
  }, [isOpen, status]);

  if (!isOpen) {
    return null;
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateApplication(form);
    setErrors(nextErrors);

    if (hasApplicationErrors(nextErrors)) {
      return;
    }

    setSubmitState('submitting');

    try {
      await submitApplication(form);
      setSubmitState('success');
      onSubmitted(form.email);
      setForm(initialForm);
    } catch {
      setSubmitState('error');
    }
  };

  const updateField = (field: keyof ApplicationFormValues, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }
  };

  const isSubmitting = submitState === 'submitting';

  return (
    <div
      className="fixed inset-0 z-[90] grid place-items-center bg-black/78 p-4 backdrop-blur-xl"
      role="dialog"
      aria-modal="true"
      aria-labelledby="access-modal-title"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="access-modal-shell relative max-h-[min(760px,calc(100vh-2rem))] w-full max-w-[620px] overflow-y-auto border border-white/[0.14] bg-[#080808]/95 p-5 shadow-[0_40px_140px_rgba(0,0,0,0.7)] sm:p-7">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_72%_0%,rgba(204,255,0,0.10),transparent_18rem),radial-gradient(ellipse_at_8%_100%,rgba(255,122,26,0.18),transparent_20rem)]" />
        <div className="relative">
          <div className="flex items-start justify-between gap-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.34em] text-orange">Access Request</p>
              <h2 id="access-modal-title" className="mt-4 text-3xl font-black uppercase leading-[0.95] text-white sm:text-5xl">
                {title}
              </h2>
            </div>
            <button
              type="button"
              className="grid h-11 w-11 shrink-0 place-items-center border border-white/[0.16] text-xl leading-none text-mist-200 transition hover:border-lime/70 hover:text-lime"
              aria-label="关闭申请弹窗"
              onClick={onClose}
            >
              ×
            </button>
          </div>

          <p className="mt-5 text-sm leading-7 text-mist-300">{description}</p>

          {trigger && (
            <div className="mt-5 flex flex-wrap items-center gap-3 border-y border-white/[0.08] py-4 text-xs text-mist-400">
              <span>触发入口</span>
              <span className="text-mist-100">{trigger.triggerLabel}</span>
              <ApplicationStatusBadge status={submitState === 'success' ? 'pending' : status} />
            </div>
          )}

          {(submitState === 'success' || status === 'pending') && (
            <div className="mt-6 border border-lime/35 bg-lime/[0.07] p-4 text-sm leading-7 text-mist-200">
              申请已进入待审核状态。你可以继续浏览公开内容，完整案例会在审核通过后开放。
            </div>
          )}

          {status === 'rejected' && submitState !== 'success' && (
            <div className="mt-6 border border-orange/45 bg-orange/[0.08] p-4 text-sm leading-7 text-mist-200">
              当前申请暂未通过，可以重新提交。
            </div>
          )}

          {status === 'revoked' && submitState !== 'success' && (
            <div className="mt-6 border border-orange/45 bg-orange/[0.08] p-4 text-sm leading-7 text-mist-200">
              当前邮箱权限已撤销，可以重新提交申请。
            </div>
          )}

          {shouldShowForm && submitState !== 'success' && (
            <form className="mt-7 grid gap-4" onSubmit={handleSubmit} noValidate>
              <label className="grid gap-2 text-sm text-mist-300">
                姓名 / 称呼
                <input
                  value={form.name}
                  autoComplete="name"
                  disabled={isSubmitting}
                  className={`min-h-12 border bg-black/60 px-4 text-white outline-none transition focus:border-lime/70 disabled:cursor-not-allowed disabled:opacity-60 ${
                    errors.name ? 'border-orange/65' : 'border-white/[0.12]'
                  }`}
                  onChange={(event) => updateField('name', event.target.value)}
                />
                {errors.name && <span className="text-xs text-orange">{errors.name}</span>}
              </label>

              <label className="grid gap-2 text-sm text-mist-300">
                邮箱
                <input
                  value={form.email}
                  type="email"
                  autoComplete="email"
                  disabled={isSubmitting}
                  className={`min-h-12 border bg-black/60 px-4 text-white outline-none transition focus:border-lime/70 disabled:cursor-not-allowed disabled:opacity-60 ${
                    errors.email ? 'border-orange/65' : 'border-white/[0.12]'
                  }`}
                  onChange={(event) => updateField('email', event.target.value)}
                />
                {errors.email && <span className="text-xs text-orange">{errors.email}</span>}
              </label>

              {submitState === 'error' && (
                <p className="border border-orange/45 bg-orange/[0.07] p-3 text-sm text-mist-200">
                  提交失败，请稍后重试。
                </p>
              )}

              <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="min-h-12 flex-1 border border-lime/80 bg-lime px-6 text-sm font-black uppercase tracking-[0.14em] text-ink-950 shadow-[0_0_40px_rgba(204,255,0,0.18)] transition hover:border-white hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? '提交中...' : '提交申请'}
                </button>
                <button
                  type="button"
                  disabled={isSubmitting}
                  className="min-h-12 border border-white/[0.18] px-6 text-sm font-semibold text-mist-100 transition hover:border-lime/70 hover:text-lime disabled:cursor-not-allowed disabled:opacity-60"
                  onClick={onClose}
                >
                  取消
                </button>
              </div>
            </form>
          )}

          {(submitState === 'success' || status === 'pending') && (
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                className="min-h-12 flex-1 border border-lime/70 bg-lime px-6 text-sm font-black uppercase tracking-[0.14em] text-ink-950 transition hover:border-white hover:bg-white"
                onClick={onClose}
              >
                知道了
              </button>
            </div>
          )}

          {(status === 'rejected' || status === 'revoked') && submitState !== 'success' && (
            <button
              type="button"
              className="mt-4 text-sm font-semibold text-mist-300 underline decoration-white/20 underline-offset-4 transition hover:text-lime"
              onClick={onRejectedResubmit}
            >
              重新提交
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
