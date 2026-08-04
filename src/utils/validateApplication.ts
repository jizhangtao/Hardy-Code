import type { ApplicationFormErrors, ApplicationFormValues } from '../types/access';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateApplication(values: ApplicationFormValues): ApplicationFormErrors {
  const errors: ApplicationFormErrors = {};

  if (!values.name.trim()) {
    errors.name = '请输入姓名或称呼。';
  }

  if (!values.email.trim()) {
    errors.email = '请输入邮箱。';
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = '请输入正确的邮箱格式。';
  }

  return errors;
}

export function hasApplicationErrors(errors: ApplicationFormErrors) {
  return Boolean(errors.name || errors.email);
}
