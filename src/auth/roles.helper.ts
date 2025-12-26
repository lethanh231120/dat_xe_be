export function getUserRoles(user: { rule: number }) {
  return {
    isNormal: user.rule === 0,
    isDrive: user.rule === 1,
    isBusinessOwner: user.rule === 2,
    isAdmin: user.rule === 3,
  };
}
