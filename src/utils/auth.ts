import type { PartnerRole } from '../data/commodities';

export const BUYER_ROLE: PartnerRole = 'Pembeli Internasional (Buyer)';

export interface RegisteredAccount {
  id: string;
  companyName: string;
  email: string;
  password: string;
  role: PartnerRole;
  createdAt: string;
}

export interface SessionInfo {
  role: PartnerRole;
  email: string;
  companyName?: string;
}

export interface PendingRfqIntent {
  commodityId?: string;
  commodityName?: string;
  autoMatch?: boolean;
  source?: 'catalog' | 'detail' | 'hero' | 'rfq-form' | 'lock';
}

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function shouldRequireBuyerAuthForRfq(session: SessionInfo | null): boolean {
  return !session || session.role !== BUYER_ROLE;
}

export function findAccountByEmail(
  accounts: RegisteredAccount[],
  email: string,
): RegisteredAccount | undefined {
  const target = normalizeEmail(email);
  return accounts.find((acc) => normalizeEmail(acc.email) === target);
}

export function validateLoginInput(
  email: string,
  password: string,
  accounts: RegisteredAccount[] = [],
): { valid: boolean; error: string | null; account?: RegisteredAccount } {
  const trimmedEmail = email.trim();
  if (!trimmedEmail || !trimmedEmail.includes('@') || !trimmedEmail.includes('.')) {
    return { valid: false, error: 'Masukkan alamat email korporat yang valid.' };
  }
  if (password.trim().length < 4) {
    return { valid: false, error: 'Kata sandi minimal 4 karakter.' };
  }

  const matched = findAccountByEmail(accounts, trimmedEmail);
  if (matched && matched.password !== password) {
    return { valid: false, error: 'Kata sandi tidak sesuai dengan akun yang terdaftar.' };
  }

  return { valid: true, error: null, account: matched };
}

export function validateSignUpInput(params: {
  companyName: string;
  email: string;
  password: string;
  existingAccounts: RegisteredAccount[];
}): { valid: boolean; error: string | null } {
  const company = params.companyName.trim();
  if (company.length < 2) {
    return { valid: false, error: 'Nama perusahaan minimal 2 karakter.' };
  }

  const trimmedEmail = params.email.trim();
  if (!trimmedEmail || !trimmedEmail.includes('@') || !trimmedEmail.includes('.')) {
    return { valid: false, error: 'Masukkan alamat email perusahaan yang valid.' };
  }

  if (findAccountByEmail(params.existingAccounts, trimmedEmail)) {
    return {
      valid: false,
      error: 'Email ini sudah terdaftar. Silakan masuk melalui tab Masuk.',
    };
  }

  if (params.password.length < 6) {
    return { valid: false, error: 'Kata sandi minimal 6 karakter.' };
  }

  return { valid: true, error: null };
}

export function getRfqAuthRedirectMessage(intent: PendingRfqIntent | null): string | null {
  if (!intent) return null;

  if (intent.source === 'lock') {
    return 'Masuk atau daftar akun Pembeli terlebih dahulu untuk mengunci alokasi dan membuat kontrak digital.';
  }

  if (intent.commodityName) {
    return `Untuk membuat permintaan RFQ ${intent.commodityName}, silakan masuk atau daftar akun Pembeli terlebih dahulu.`;
  }

  return 'Untuk membuat permintaan RFQ dan memantau kontrak escrow, silakan masuk atau daftar akun Pembeli terlebih dahulu.';
}
