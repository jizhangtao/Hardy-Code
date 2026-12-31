import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useSiteLanguage } from '../../context/SiteLanguage';
import { submitApplication } from '../../services/applicationService';
import type { AccessTrigger, ApplicationFormErrors, ApplicationFormValues, ApplicationStatus } from '../../types/access';
import { hasApplicationErrors, validateApplication } from '../../utils/validateApplication';

interface AccessRequestModalProps {
  isOpen: boolean;
  status: ApplicationStatus;
  trigger?: AccessTrigger | null;
  onClose: () => void;
  onSubmitted: (email: string) => void;
  onRejectedResubmit: () => void;
}
const initialForm: ApplicationFormValues = { name: '', email: '' };

export function AccessRequestModal({ isOpen, status, trigger, onClose, onSubmitted, onRejectedResubmit }: AccessRequestModalProps) {
  const { t } = useSiteLanguage();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState<ApplicationFormErrors>({});
  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const panel = useRef<HTMLDivElement>(null);
  const isSubmitting = submitState === 'submitting';
  const state = submitState === 'success' ? 'pending' : status;
  const shouldShowForm = state === 'idle' || state === 'rejected' || state === 'revoked';
  const messages: Record<ApplicationStatus, { title: string; detail: string }> = {
    idle: { title: t('申请完整作品访问', 'Request portfolio access'), detail: t('公开项目概览可直接浏览。填写姓名和邮箱，审核通过后即可查看完整案例。', 'Public project previews are open. Leave your name and email to request access to full case studies.') },
    pending: { title: t('申请已提交，等待审核', 'Request submitted'), detail: t('感谢你的申请。我会尽快审核。你可以继续浏览公开内容，审核通过后当前浏览器会识别访问权限。', 'Thank you for your request. You can continue browsing public work while it is reviewed. This browser will recognize your access once approved.') },
    approved: { title: t('访问已通过', 'Access approved'), detail: t('你已获得完整案例访问权限。返回作品列表即可查看详情。', 'Your request has been approved. Return to selected work to view full case studies.') },
    rejected: { title: t('申请暂未通过', 'Request not approved'), detail: t('当前申请暂未通过。如有需要，可以重新提交。', 'Your current request was not approved. You may submit a new request if needed.') },
    revoked: { title: t('访问权限已撤销', 'Access revoked'), detail: t('当前邮箱的访问权限已撤销。如有需要，可以重新提交。', 'Access for this email has been revoked. You may submit a new request if needed.') },
  };

  useEffect(() => {
    if (!isOpen) { setSubmitState('idle'); setErrors({}); return; }
    const oldOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = 'hidden';
    const first = panel.current?.querySelector<HTMLElement>('input, button');
    first?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key !== 'Tab') return;
      const focusable = Array.from(panel.current?.querySelectorAll<HTMLElement>('button:not(:disabled), input:not(:disabled), a[href], textarea:not(:disabled)') || []);
      const firstItem = focusable[0], last = focusable[focusable.length - 1];
      if (!firstItem || !last) return;
      if (event.shiftKey && document.activeElement === firstItem) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); firstItem.focus(); }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = oldOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previousFocus?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next = validateApplication(form);
    setErrors(next);
    if (hasApplicationErrors(next)) return;
    setSubmitState('submitting');
    try {
      await submitApplication(form);
      setSubmitState('success');
      onSubmitted(form.email);
      setForm(initialForm);
    } catch { setSubmitState('error'); }
  };
  const update = (field: keyof ApplicationFormValues, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };
  const emailError = !form.email.trim() ? t('请输入邮箱。', 'Enter your email address.') : t('请输入正确的邮箱格式。', 'Enter a valid email address.');

  return (
    <div className="fixed inset-0 z-[90] grid place-items-center bg-black/70 p-4 backdrop-blur-md" role="dialog" aria-modal="true" aria-labelledby="access-modal-title" onMouseDown={(event) => { if (event.target === event.currentTarget && !isSubmitting) onClose(); }}>
      <div ref={panel} className="access-modal-shell relative max-h-[calc(100dvh-2rem)] w-full max-w-[520px] overflow-y-auto border border-[#d5d5d1] bg-[#f5f5f3] p-6 text-[#151515] shadow-[0_30px_100px_rgba(0,0,0,0.45)] sm:p-9" style={{ colorScheme: 'light' }}>
        <div className="flex items-start justify-between gap-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#62625e]">Hello Hardy / Access</p>
            <h2 id="access-modal-title" className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">{messages[state].title}</h2>
          </div>
          <button type="button" className="grid h-10 w-10 shrink-0 place-items-center border border-[#d5d5d1] text-xl transition hover:bg-[#e5e5e2]" aria-label={t('关闭申请弹窗', 'Close access dialog')} onClick={onClose}>×</button>
        </div>
        <p className="mt-5 text-base leading-7 text-[#62625e]" aria-live="polite">{messages[state].detail}</p>
        {trigger && <p className="mt-5 border-y border-[#d5d5d1] py-3 text-sm text-[#555550]">{t('访问入口：', 'Requested from: ')}{trigger.triggerLabel}</p>}
        {shouldShowForm && (
          <form className="mt-6 grid gap-4" onSubmit={handleSubmit} noValidate>
            <label className="grid gap-2 text-sm font-semibold">{t('姓名 / 称呼', 'Name')}
              <input value={form.name} autoComplete="name" disabled={isSubmitting} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'access-name-error' : undefined} className={'min-h-12 border bg-white px-4 outline-none transition focus:border-[#6d8700] ' + (errors.name ? 'border-red-500' : 'border-[#c8c8c4]')} onChange={(event) => update('name', event.target.value)} />
              {errors.name && <span id="access-name-error" className="text-sm font-normal text-red-700">{t('请输入姓名或称呼。', 'Enter your name.')}</span>}
            </label>
            <label className="grid gap-2 text-sm font-semibold">{t('邮箱', 'Email')}
              <input value={form.email} type="email" autoComplete="email" disabled={isSubmitting} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'access-email-error' : undefined} className={'min-h-12 border bg-white px-4 outline-none transition focus:border-[#6d8700] ' + (errors.email ? 'border-red-500' : 'border-[#c8c8c4]')} onChange={(event) => update('email', event.target.value)} />
              {errors.email && <span id="access-email-error" className="text-sm font-normal text-red-700">{emailError}</span>}
            </label>
            {submitState === 'error' && <p role="alert" className="border border-red-300 bg-red-50 p-3 text-sm text-red-800">{t('提交失败，请稍后重试。', 'Submission failed. Please try again.')}</p>}
            <button type="submit" disabled={isSubmitting} className="mt-2 min-h-12 bg-[#151515] px-6 text-sm font-bold text-white transition hover:bg-[#354200] disabled:opacity-50">{isSubmitting ? t('提交中…', 'Submitting…') : t('提交申请', 'Submit request')}</button>
            {(state === 'rejected' || state === 'revoked') && <button type="button" className="text-sm text-[#555550] underline" onClick={onRejectedResubmit}>{t('清除状态并重新申请', 'Reset status and reapply')}</button>}
          </form>
        )}
        {!shouldShowForm && <button type="button" className="mt-7 min-h-12 w-full bg-[#151515] px-6 text-sm font-bold text-white hover:bg-[#354200]" onClick={onClose}>{t('继续浏览', 'Continue browsing')}</button>}
      </div>
    </div>
  );
}
