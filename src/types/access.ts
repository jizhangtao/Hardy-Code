export type ApplicationStatus = 'idle' | 'pending' | 'approved' | 'rejected' | 'revoked';

export interface ApplicationFormValues {
  name: string;
  email: string;
}

export interface ApplicationFormErrors {
  name?: string;
  email?: string;
}

export interface AccessTrigger {
  // triggerId 用于统计和定位用户从哪个受限入口触发申请。
  triggerId: string;
  triggerLabel: string;
}
