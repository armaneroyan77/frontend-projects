import { formatNumber } from "./format"

const MIN_SALARY = 60_000
const MAX_SALARY = 100_000_000

export const salaryRules = {
    required: "please fill your salary",
    pattern: { value: /^[0-9]+$/, message: "salary must be a number" },
    min: { value: MIN_SALARY, message: `Salary must be at least ${formatNumber(MIN_SALARY)} AMD` },
    max: { value: MAX_SALARY, message: `Salary can't be more than ${formatNumber(MAX_SALARY)} AMD` },
    setValueAs: (v: string | number) => /^[0-9]+$/.test(String(v)) ? Number(v) : v
}
