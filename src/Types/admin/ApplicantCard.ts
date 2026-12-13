export interface ApplicantCardItem {
  id: string;
  fullName: string;
  email: string;
  specialty: string;
  city: string;
  isVerified: boolean;
  appliedAt?: string;
}
// export interface AdminApplicantsUIProps {
//   applicants?: ApplicantCardItem[];
//   isLoading?: boolean;
//   errorMessage?: string | null;
//   searchQuery?: string;
//   activeFilter?: "all" | "pending" | "verified";
//   processingId?: string | null;
//   onSearchChange?: (value: string) => void;
//   onFilterChange?: (filter: "all" | "pending" | "verified") => void;
//   onActivateAccount?: (applicant: ApplicantCardItem) => void;
//   onRejectOrDisable?: (applicant: ApplicantCardItem) => void;
// }
export interface ApplicantType {
  id: string;
  age: string;
  city: string;
  created_at: string;
  fullName: string;
  active: boolean;
  phone: string;
  specialty: string;
  status: string;
  token: string;
  email:string
}
