export type Role = "factory" | "technician" | "admin";
export type Urgency = "low" | "medium" | "high";
export type JobStatus = "reported" | "matching" | "escalated" | "accepted" | "on_the_way" | "in_progress" | "done";
export interface Profile { id: string; phone: string; role: Role; name: string }
export interface Factory { id: string; owner_id: string; name: string; address: string; location: { lat: number; lng: number } }
export interface Machine { id: string; factory_id: string; name: string; type: string; brand: string; lastRepair: string; jobsCount: number }
export interface Skill { id: string; name: string }
export interface Technician { id: string; profile_id: string; skill_ids: string[]; location: { lat: number; lng: number }; service_radius_km: number; is_verified: boolean; is_available: boolean; rating_avg: number }
export interface Job { id: string; factory_id: string; machine_id: string; skill_id: string; title: string; description: string; location: string; time: string; amount: number; photo_url: string | null; urgency: Urgency; status: JobStatus; technician_id: string | null; created_at: string; accepted_at: string | null; completed_at: string | null; scene: "gauge" | "conveyor" | "turbine" | "factory" }
export interface JobStatusHistory { job_id: string; status: JobStatus; changed_by: string; changed_at: string }
export interface JobOffer { job_id: string; technician_id: string; notified_at: string; response: "pending" | "accepted" | "declined" | "taken"; responded_at: string | null }
export interface Rating { job_id: string; score: number; comment: string }
