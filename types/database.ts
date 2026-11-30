// Peta nama tabel -> tipe baris. Sumber untuk repository (Tahap 6) dan migration SQL (Tahap 7).
import type { Announcement, Banner, DigitalCollection, Faq, Feedback, Gallery, Notification, Post } from "./content";
import type { AssetMaintenance, InventoryAsset, InventoryMutation, StockOpname, StockOpnameItem } from "./inventory";
import type { AuditLog, Permission, Role, RolePermission, User, UserRole } from "./user";
import type { Author, Book, BookAuthor, BookCopy, BookFavorite, BookSubject, Category, Classification, CollectionMovement, AcquisitionSource, Location, Publisher, Subject } from "./collection";
import type { LibraryProfile, OrganizationUnit, StaffPosition, StaffProfile } from "./identity";
import type { Member, MemberCategory, MembershipApplication, MembershipCard, MembershipStatusHistory } from "./member";
import type { CirculationPolicy, Fine, Loan, LoanItem, Payment, Renewal, Reservation, Return } from "./circulation";
import type { Visit, VisitorCategory, VisitPurpose } from "./visit";
import type { Procurement, ProcurementItem, ProcurementRequest, Supplier } from "./procurement";
import type { DocumentArchive, IncomingLetter, LetterDisposition, OutgoingLetter } from "./administration";
import type { Event, EventAttendance, EventCertificate, EventRegistration } from "./event";
import type { ReportJob, ReportTemplate, SystemSetting } from "./report";

export interface Database {
  // Pengguna
  users: User;
  roles: Role;
  permissions: Permission;
  user_roles: UserRole;
  role_permissions: RolePermission;
  audit_logs: AuditLog;
  // Identitas
  library_profiles: LibraryProfile;
  staff_profiles: StaffProfile;
  staff_positions: StaffPosition;
  organization_units: OrganizationUnit;
  // Koleksi
  books: Book;
  book_copies: BookCopy;
  authors: Author;
  book_authors: BookAuthor;
  publishers: Publisher;
  categories: Category;
  subjects: Subject;
  classifications: Classification;
  locations: Location;
  acquisition_sources: AcquisitionSource;
  collection_movements: CollectionMovement;
  book_subjects: BookSubject; // tambahan
  book_favorites: BookFavorite; // tambahan
  // Anggota
  members: Member;
  member_categories: MemberCategory;
  membership_cards: MembershipCard;
  membership_applications: MembershipApplication;
  membership_status_histories: MembershipStatusHistory;
  // Sirkulasi
  loans: Loan;
  loan_items: LoanItem;
  returns: Return;
  reservations: Reservation;
  renewals: Renewal;
  fines: Fine;
  payments: Payment;
  circulation_policies: CirculationPolicy;
  // Pengunjung
  visits: Visit;
  visitor_categories: VisitorCategory;
  visit_purposes: VisitPurpose;
  // Pengadaan dan inventaris
  procurement_requests: ProcurementRequest;
  procurements: Procurement;
  procurement_items: ProcurementItem;
  suppliers: Supplier;
  inventory_assets: InventoryAsset;
  inventory_mutations: InventoryMutation;
  stock_opnames: StockOpname;
  stock_opname_items: StockOpnameItem;
  asset_maintenance: AssetMaintenance;
  // Administrasi
  incoming_letters: IncomingLetter;
  outgoing_letters: OutgoingLetter;
  letter_dispositions: LetterDisposition;
  document_archives: DocumentArchive;
  // Kegiatan
  events: Event;
  event_registrations: EventRegistration;
  event_attendances: EventAttendance;
  event_certificates: EventCertificate;
  // Konten
  posts: Post;
  announcements: Announcement;
  banners: Banner;
  galleries: Gallery;
  faqs: Faq;
  feedbacks: Feedback;
  digital_collections: DigitalCollection;
  notifications: Notification;
  // Laporan
  report_templates: ReportTemplate;
  report_jobs: ReportJob;
  system_settings: SystemSetting;
}

export type TableName = keyof Database;
export type Row<T extends TableName> = Database[T];
