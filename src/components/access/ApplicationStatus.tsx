import type { ApplicationStatus as ApplicationStatusType } from '../../types/access';

interface ApplicationStatusProps {
  status: ApplicationStatusType;
}

const statusCopy: Record<ApplicationStatusType, { label: string; className: string }> = {
  idle: {
    label: '未申请',
    className: 'border-white/[0.12] text-mist-400',
  },
  pending: {
    label: '申请已提交，等待审核',
    className: 'border-lime/35 bg-lime/[0.07] text-lime',
  },
  approved: {
    label: '访问已通过',
    className: 'border-lime/45 bg-lime/[0.10] text-lime',
  },
  rejected: {
    label: '申请暂未通过',
    className: 'border-orange/45 bg-orange/[0.08] text-orange',
  },
  revoked: {
    label: '访问已撤销',
    className: 'border-orange/45 bg-orange/[0.08] text-orange',
  },
};

export function ApplicationStatus({ status }: ApplicationStatusProps) {
  const copy = statusCopy[status];

  return (
    <span className={`inline-flex min-h-8 items-center border px-3 text-xs font-semibold ${copy.className}`}>
      {copy.label}
    </span>
  );
}
