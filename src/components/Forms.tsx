// Singlish: NURSE ho NURSE_IN_CHARGE role ekakda kiyala check karana helper eka
import type { UserRole } from '../types/models';

export function nursing(role: UserRole): boolean {
  return role === 'NURSE' || role === 'NURSE_IN_CHARGE';
}
