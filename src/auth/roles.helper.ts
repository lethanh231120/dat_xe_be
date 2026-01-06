import { UserRule } from 'src/common/enums/user-rule.enum';

export function getUserRoles(user: { rule: number }) {
  return {
    isNormal: user.rule === UserRule.USER,
    isDrive: user.rule === UserRule.DRIVE,
    isBusinessOwner: user.rule === UserRule.BUSINESS_OWER,
    isAdmin: user.rule === UserRule.ADMIN,
  };
}
