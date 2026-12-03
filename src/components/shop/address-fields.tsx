"use client";
import { useTranslations } from "next-intl";
import { provinces, wards } from "@/mocks/data";
import { Field, Input, Select } from "@/components/ui/input";

export interface AddressValue { recipient_name: string; phone: string; email?: string; province_code: string; ward_code: string; street: string }
export type AddressErrors = Partial<Record<keyof AddressValue, string>>;

/** Kiểm tra dữ liệu địa chỉ theo docs/plan.md mục 10.2. Trả về lỗi cho từng ô. */
export function validateAddress(v: AddressValue, t: (k: string, p?: Record<string, string>) => string, labels: Record<string, string>, withEmail = false): AddressErrors {
  const e: AddressErrors = {};
  const name = v.recipient_name.trim();
  if (!name) e.recipient_name = t("required", { field: labels.name.toLowerCase() });
  else if (name.length < 2 || name.length > 100) e.recipient_name = t("nameLength");
  const phone = v.phone.replace(/\s/g, "").replace(/^\+84/, "0");
  if (!phone) e.phone = t("required", { field: labels.phone.toLowerCase() });
  else if (!/^0\d{9}$/.test(phone)) e.phone = t("phone");
  if (withEmail && v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = t("email");
  if (!v.province_code) e.province_code = t("requiredSelect", { field: labels.province.toLowerCase() });
  if (!v.ward_code) e.ward_code = t("requiredSelect", { field: labels.ward.toLowerCase() });
  const st = v.street.trim();
  if (!st) e.street = t("required", { field: labels.street.toLowerCase() });
  else if (st.length < 5 || st.length > 255) e.street = t("streetLength");
  return e;
}

export function AddressFields({ value, onChange, errors, showContact = true, showAddress = true, withEmail = false, idPrefix = "addr" }: { value: AddressValue; onChange: (v: AddressValue) => void; errors: AddressErrors; showContact?: boolean; showAddress?: boolean; withEmail?: boolean; idPrefix?: string }) {
  const t = useTranslations("checkout");
  const set = (k: keyof AddressValue, v: string) => onChange({ ...value, [k]: v, ...(k === "province_code" ? { ward_code: "" } : {}) });
  const wardList = wards.filter((w) => w.province_code === value.province_code);
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {showContact && (
        <>
          <Field label={t("fullName")} htmlFor={`${idPrefix}-name`} error={errors.recipient_name} required>
            <Input id={`${idPrefix}-name`} value={value.recipient_name} onChange={(e) => set("recipient_name", e.target.value)} aria-invalid={!!errors.recipient_name} autoComplete="name" />
          </Field>
          <Field label={t("phone")} htmlFor={`${idPrefix}-phone`} error={errors.phone} required>
            <Input id={`${idPrefix}-phone`} value={value.phone} onChange={(e) => set("phone", e.target.value)} aria-invalid={!!errors.phone} inputMode="tel" autoComplete="tel" placeholder="09xx xxx xxx" />
          </Field>
          {withEmail && (
            <Field label={t("email")} htmlFor={`${idPrefix}-email`} error={errors.email} hint={t("emailHint")} className="sm:col-span-2">
              <Input id={`${idPrefix}-email`} type="email" value={value.email ?? ""} onChange={(e) => set("email", e.target.value)} aria-invalid={!!errors.email} autoComplete="email" />
            </Field>
          )}
        </>
      )}
      {showAddress && (<>
      <Field label={t("province")} htmlFor={`${idPrefix}-prov`} error={errors.province_code} required>
        <Select id={`${idPrefix}-prov`} value={value.province_code} onChange={(e) => set("province_code", e.target.value)} aria-invalid={!!errors.province_code}>
          <option value="">{t("provincePlaceholder")}</option>
          {provinces.map((p) => <option key={p.code} value={p.code}>{p.name}</option>)}
        </Select>
      </Field>
      <Field label={t("ward")} htmlFor={`${idPrefix}-ward`} error={errors.ward_code} required>
        <Select id={`${idPrefix}-ward`} value={value.ward_code} onChange={(e) => set("ward_code", e.target.value)} disabled={!value.province_code} aria-invalid={!!errors.ward_code}>
          <option value="">{t("wardPlaceholder")}</option>
          {wardList.map((w) => <option key={w.code} value={w.code}>{w.name}</option>)}
        </Select>
      </Field>
      <Field label={t("street")} htmlFor={`${idPrefix}-street`} error={errors.street} hint={t("addressNote")} required className="sm:col-span-2">
        <Input id={`${idPrefix}-street`} value={value.street} onChange={(e) => set("street", e.target.value)} placeholder={t("streetPlaceholder")} aria-invalid={!!errors.street} autoComplete="street-address" />
      </Field>
      </>)}
    </div>
  );
}

export function formatAddress(a: { street: string; ward_code: string; province_code: string }) {
  const w = wards.find((x) => x.code === a.ward_code)?.name;
  const p = provinces.find((x) => x.code === a.province_code)?.name;
  return [a.street, w, p].filter(Boolean).join(", ");
}
