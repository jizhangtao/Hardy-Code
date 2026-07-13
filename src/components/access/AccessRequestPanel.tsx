import { FormEvent, useState } from 'react';
import { submitAccessRequest, trackClickEvent } from '../../api/supabaseEvents';
import type { AccessRequestInput } from '../../api/supabaseEvents';

const initialForm: AccessRequestInput = {
  name: '',
  email: '',
  company: '',
  role: '',
  reason: '',
};

export function AccessRequestPanel() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus('idle');

    try {
      await trackClickEvent({
        eventName: 'access_request_submit',
        targetId: 'access-request-form',
        targetLabel: '提交访问申请',
      }).catch(() => undefined);
      await submitAccessRequest(form);
      setStatus('success');
      setForm(initialForm);
    } catch {
      setStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="apply" className="relative scroll-mt-20 overflow-hidden border-y border-white/[0.08] bg-[#080808]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_18%,rgba(204,255,0,0.10),transparent_24rem),radial-gradient(ellipse_at_18%_85%,rgba(255,122,26,0.16),transparent_26rem)]" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-[0.95fr_1.05fr] lg:px-10">
        <div className="reveal-up">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-lime">Access Request</p>
          <h2 className="mt-6 text-5xl font-black uppercase leading-[0.9] text-white sm:text-7xl">
            申请查看
            <br />
            作品权限
          </h2>
          <p className="mt-7 max-w-xl text-base leading-8 text-mist-300">
            为保护真实商业项目内容，完整案例建议通过申请后查看。请留下基本信息和查看原因，我会尽快处理。
          </p>
        </div>

        <form
          className="reveal-up grid gap-4 border border-white/[0.12] bg-white/[0.045] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.34)] backdrop-blur-xl sm:p-7"
          onSubmit={handleSubmit}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-sm text-mist-300">
              姓名
              <input
                value={form.name}
                autoComplete="name"
                required
                className="h-12 border border-white/[0.12] bg-black/40 px-4 text-white outline-none transition focus:border-lime/70"
                onChange={(event) => setForm((value) => ({ ...value, name: event.target.value }))}
              />
            </label>
            <label className="grid gap-2 text-sm text-mist-300">
              邮箱
              <input
                value={form.email}
                type="email"
                autoComplete="email"
                required
                className="h-12 border border-white/[0.12] bg-black/40 px-4 text-white outline-none transition focus:border-lime/70"
                onChange={(event) => setForm((value) => ({ ...value, email: event.target.value }))}
              />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-sm text-mist-300">
              公司 / 团队
              <input
                value={form.company}
                autoComplete="organization"
                className="h-12 border border-white/[0.12] bg-black/40 px-4 text-white outline-none transition focus:border-lime/70"
                onChange={(event) => setForm((value) => ({ ...value, company: event.target.value }))}
              />
            </label>
            <label className="grid gap-2 text-sm text-mist-300">
              身份 / 职位
              <input
                value={form.role}
                autoComplete="organization-title"
                className="h-12 border border-white/[0.12] bg-black/40 px-4 text-white outline-none transition focus:border-lime/70"
                onChange={(event) => setForm((value) => ({ ...value, role: event.target.value }))}
              />
            </label>
          </div>

          <label className="grid gap-2 text-sm text-mist-300">
            申请原因
            <textarea
              value={form.reason}
              rows={4}
              className="resize-none border border-white/[0.12] bg-black/40 px-4 py-3 text-white outline-none transition focus:border-lime/70"
              placeholder="可选：简单说明你希望查看作品集的原因。"
              onChange={(event) => setForm((value) => ({ ...value, reason: event.target.value }))}
            />
          </label>

          <button
            type="submit"
            data-analytics-id="access-request-submit"
            data-analytics-label="申请访问"
            disabled={isSubmitting}
            className="mt-2 h-12 bg-lime px-6 text-sm font-black uppercase tracking-[0.14em] text-ink-950 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? '提交中...' : '申请访问'}
          </button>

          {status === 'success' && (
            <p className="border border-lime/40 bg-lime/[0.08] p-4 text-sm leading-7 text-mist-200">
              申请已提交，我会尽快处理。
            </p>
          )}
          {status === 'error' && (
            <p className="border border-orange/50 bg-orange/[0.08] p-4 text-sm leading-7 text-mist-200">
              提交失败，请稍后再试。
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
