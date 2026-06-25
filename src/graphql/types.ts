import { gql } from '@apollo/client';
import * as Apollo from '@apollo/client';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
const defaultOptions = {} as const;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  Date: { input: Date; output: Date; }
  Upload: { input: any; output: any; }
};

export type AcademyEventAttendance = {
  __typename?: 'AcademyEventAttendance';
  academy_event_attendance_id: Scalars['String']['output'];
  academy_participant: AcademyParticipant;
  academy_participant_id: Scalars['String']['output'];
  created_at: Scalars['Date']['output'];
  note?: Maybe<Scalars['String']['output']>;
  presence_status: AcademyPresenceStatus;
  stadium_event: StadiumEvent;
  stadium_event_id: Scalars['String']['output'];
  stadium_id: Scalars['String']['output'];
  updated_at: Scalars['Date']['output'];
};

export type AcademyEventAttendanceFilterableFieldsEnum =
  | 'presence_status';

export type AcademyEventAttendanceFindOptionsInput = {
  end_date_time?: InputMaybe<Scalars['Date']['input']>;
  filterOption?: InputMaybe<FilterAcademyEventAttendanceInput>;
  filterOptions?: InputMaybe<Array<FilterAcademyEventAttendanceInput>>;
  searchOption?: InputMaybe<SearchAcademyEventAttendanceInput>;
  sortOption?: InputMaybe<SortAcademyEventAttendanceInput>;
  sortOptions?: InputMaybe<Array<SortAcademyEventAttendanceInput>>;
  start_date_time?: InputMaybe<Scalars['Date']['input']>;
};

export type AcademyEventAttendanceSearchableFieldsEnum =
  | 'participant_name';

export type AcademyEventAttendanceSortableFieldsEnum =
  | 'participant_name'
  | 'presence_status';

export type AcademyGroup = {
  __typename?: 'AcademyGroup';
  academy_group_id: Scalars['String']['output'];
  color?: Maybe<Scalars['String']['output']>;
  created_at: Scalars['Date']['output'];
  description?: Maybe<Scalars['String']['output']>;
  involved_coaches: PaginatedStadiumEmployment;
  name?: Maybe<Scalars['String']['output']>;
  participants: PaginatedAcademyParticipant;
  stadium_event_groups: PaginatedStadiumEventGroup;
  stadium_events: PaginatedStadiumEvent;
  stadium_id: Scalars['String']['output'];
  updated_at: Scalars['Date']['output'];
};


export type AcademyGroupInvolved_CoachesArgs = {
  paginationInput?: InputMaybe<PaginationInput>;
  stadiumEmploymentFindOptionsInput?: InputMaybe<StadiumEmploymentFindOptionsInput>;
};


export type AcademyGroupParticipantsArgs = {
  academyParticipantFindOptionsInput?: InputMaybe<AcademyParticipantFindOptionsInput>;
  paginationInput?: InputMaybe<PaginationInput>;
};


export type AcademyGroupStadium_Event_GroupsArgs = {
  paginationInput?: InputMaybe<PaginationInput>;
  stadiumEventGroupFindOptionsInput?: InputMaybe<StadiumEventGroupFindOptionsInput>;
};


export type AcademyGroupStadium_EventsArgs = {
  paginationInput?: InputMaybe<PaginationInput>;
  stadiumEventFindOptionsInput?: InputMaybe<StadiumEventFindOptionsInput>;
};

export type AcademyGroupFilterableFieldsEnum =
  | 'academy_group_id';

export type AcademyGroupFindOptionsInput = {
  filterOption?: InputMaybe<FilterAcademyGroupInput>;
  filterOptions?: InputMaybe<Array<FilterAcademyGroupInput>>;
  searchOption?: InputMaybe<SearchAcademyGroupInput>;
  sortOption?: InputMaybe<SortAcademyGroupInput>;
  sortOptions?: InputMaybe<Array<SortAcademyGroupInput>>;
};

export type AcademyGroupSearchableFieldsEnum =
  | 'name';

export type AcademyGroupSortableFieldsEnum =
  | 'created_at'
  | 'name';

export type AcademyGuardian = {
  __typename?: 'AcademyGuardian';
  academy_guardian_id: Scalars['String']['output'];
  created_at: Scalars['Date']['output'];
  email?: Maybe<Scalars['String']['output']>;
  first_name?: Maybe<Scalars['String']['output']>;
  identifier: Scalars['String']['output'];
  invoices: PaginatedAcademyInvoice;
  job?: Maybe<Scalars['String']['output']>;
  last_name?: Maybe<Scalars['String']['output']>;
  note?: Maybe<Scalars['String']['output']>;
  participants: PaginatedAcademyParticipant;
  phone?: Maybe<Scalars['String']['output']>;
  second_phone?: Maybe<Scalars['String']['output']>;
  stadium_id: Scalars['String']['output'];
  updated_at: Scalars['Date']['output'];
  user_id?: Maybe<Scalars['String']['output']>;
};


export type AcademyGuardianInvoicesArgs = {
  academyInvoiceFindOptionsInput?: InputMaybe<AcademyInvoiceFindOptionsInput>;
  paginationInput?: InputMaybe<PaginationInput>;
};


export type AcademyGuardianParticipantsArgs = {
  academyParticipantFindOptionsInput?: InputMaybe<AcademyParticipantFindOptionsInput>;
  paginationInput?: InputMaybe<PaginationInput>;
};

export type AcademyGuardianFilterableFieldsEnum =
  | 'academy_guardian_id';

export type AcademyGuardianFindOptionsInput = {
  filterOption?: InputMaybe<FilterAcademyGuardianInput>;
  filterOptions?: InputMaybe<Array<FilterAcademyGuardianInput>>;
  searchOption?: InputMaybe<SearchAcademyGuardianInput>;
  sortOption?: InputMaybe<SortAcademyGuardianInput>;
  sortOptions?: InputMaybe<Array<SortAcademyGuardianInput>>;
};

export type AcademyGuardianSearchableFieldsEnum =
  | 'email'
  | 'first_name'
  | 'identifier'
  | 'last_name'
  | 'phone'
  | 'second_phone';

export type AcademyGuardianSortableFieldsEnum =
  | 'created_at'
  | 'email'
  | 'first_name'
  | 'identifier'
  | 'last_name'
  | 'phone'
  | 'second_phone';

export type AcademyInvoice = {
  __typename?: 'AcademyInvoice';
  academy_guardian?: Maybe<AcademyGuardian>;
  academy_guardian_id?: Maybe<Scalars['String']['output']>;
  academy_invoice_id: Scalars['String']['output'];
  academy_outfit_id?: Maybe<Scalars['String']['output']>;
  academy_outfit_variant_id?: Maybe<Scalars['String']['output']>;
  academy_participant?: Maybe<AcademyParticipant>;
  academy_participant_id?: Maybe<Scalars['String']['output']>;
  amount_to_pay: Scalars['Float']['output'];
  created_at: Scalars['Date']['output'];
  is_delivered?: Maybe<Scalars['Boolean']['output']>;
  month: Scalars['Int']['output'];
  paid_amount: Scalars['Float']['output'];
  payment_status: PaymentStatusEnum;
  receipt_link?: Maybe<Scalars['String']['output']>;
  stadium_id: Scalars['String']['output'];
  to_pay_before?: Maybe<Scalars['Date']['output']>;
  transactions: PaginatedStadiumTransaction;
  type: AcademyInvoiceTypeEnum;
  updated_at: Scalars['Date']['output'];
  year: Scalars['Int']['output'];
};


export type AcademyInvoiceTransactionsArgs = {
  StadiumTransactionFindOptionsInput?: InputMaybe<StadiumTransactionFindOptionsInput>;
  paginationInput?: InputMaybe<PaginationInput>;
};

export type AcademyInvoiceFilterableFieldsEnum =
  | 'academy_invoice_id'
  | 'month'
  | 'payment_status'
  | 'type'
  | 'year';

export type AcademyInvoiceFindOptionsInput = {
  after_month?: InputMaybe<Scalars['Int']['input']>;
  after_year?: InputMaybe<Scalars['Int']['input']>;
  filterOption?: InputMaybe<FilterAcademyInvoiceInput>;
  filterOptions?: InputMaybe<Array<FilterAcademyInvoiceInput>>;
  searchOption?: InputMaybe<SearchAcademyInvoiceInput>;
  sortOption?: InputMaybe<SortAcademyInvoiceInput>;
  sortOptions?: InputMaybe<Array<SortAcademyInvoiceInput>>;
};

export type AcademyInvoiceSearchableFieldsEnum =
  | 'academy_invoice_id';

export type AcademyInvoiceSortableFieldsEnum =
  | 'academy_invoice_id'
  | 'amount_to_pay'
  | 'created_at'
  | 'month'
  | 'participant_last_name'
  | 'participant_name'
  | 'status'
  | 'to_pay_before'
  | 'type'
  | 'year';

export type AcademyInvoiceTypeEnum =
  | 'ACADEMY_INSURANCE_INVOICE'
  | 'ACADEMY_OUTFIT_INVOICE'
  | 'ACADEMY_REGISTRATION_FEE_INVOICE'
  | 'ACADEMY_SUBSCRIPTION_INVOICE';

export type AcademyOutfit = {
  __typename?: 'AcademyOutfit';
  academy_outfit_id: Scalars['String']['output'];
  available_stock: Scalars['Float']['output'];
  created_at: Scalars['Date']['output'];
  description?: Maybe<Scalars['String']['output']>;
  image?: Maybe<File>;
  price: Scalars['Float']['output'];
  stadium_id: Scalars['String']['output'];
  title?: Maybe<Scalars['String']['output']>;
  updated_at: Scalars['Date']['output'];
  variants: PaginatedAcademyOutfitVariant;
};


export type AcademyOutfitVariantsArgs = {
  academyOutfitVariantFindOptionsInput?: InputMaybe<AcademyOutfitVariantFindOptionsInput>;
  paginationInput?: InputMaybe<PaginationInput>;
};

export type AcademyOutfitFilterableFieldsEnum =
  | 'academy_outfit_id'
  | 'stadium_id';

export type AcademyOutfitFindOptionsInput = {
  filterOption?: InputMaybe<FilterAcademyOutfitInput>;
  filterOptions?: InputMaybe<Array<FilterAcademyOutfitInput>>;
  searchOption?: InputMaybe<SearchAcademyOutfitInput>;
  sortOption?: InputMaybe<SortAcademyOutfitInput>;
  sortOptions?: InputMaybe<Array<SortAcademyOutfitInput>>;
};

export type AcademyOutfitSearchableFieldsEnum =
  | 'description'
  | 'title';

export type AcademyOutfitSortableFieldsEnum =
  | 'created_at'
  | 'price'
  | 'title';

export type AcademyOutfitVariant = {
  __typename?: 'AcademyOutfitVariant';
  academy_outfit: AcademyOutfit;
  academy_outfit_id: Scalars['String']['output'];
  academy_outfit_variant_id: Scalars['String']['output'];
  available_stock: Scalars['Float']['output'];
  created_at: Scalars['Date']['output'];
  price: Scalars['Float']['output'];
  size: Scalars['String']['output'];
  stadium_id: Scalars['String']['output'];
  stock: Scalars['Int']['output'];
  updated_at: Scalars['Date']['output'];
};

export type AcademyOutfitVariantFilterableFieldsEnum =
  | 'academy_outfit_id'
  | 'academy_outfit_variant_id'
  | 'size'
  | 'stadium_id';

export type AcademyOutfitVariantFindOptionsInput = {
  filterOption?: InputMaybe<FilterAcademyOutfitVariantInput>;
  filterOptions?: InputMaybe<Array<FilterAcademyOutfitVariantInput>>;
  searchOption?: InputMaybe<SearchAcademyOutfitVariantInput>;
  sortOption?: InputMaybe<SortAcademyOutfitVariantInput>;
  sortOptions?: InputMaybe<Array<SortAcademyOutfitVariantInput>>;
};

export type AcademyOutfitVariantSearchableFieldsEnum =
  | 'size';

export type AcademyOutfitVariantSortableFieldsEnum =
  | 'created_at'
  | 'price'
  | 'size'
  | 'stock';

export type AcademyParticipant = {
  __typename?: 'AcademyParticipant';
  academy_group?: Maybe<AcademyGroup>;
  academy_group_id?: Maybe<Scalars['String']['output']>;
  academy_guardian?: Maybe<AcademyGuardian>;
  academy_guardian_id?: Maybe<Scalars['String']['output']>;
  academy_participant_id: Scalars['String']['output'];
  attendance: PaginatedAcademyEventAttendance;
  birth_date: Scalars['Date']['output'];
  created_at: Scalars['Date']['output'];
  gender: GenderEnum;
  image?: Maybe<File>;
  invoices: PaginatedAcademyInvoice;
  last_name?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  note?: Maybe<Scalars['String']['output']>;
  special_price?: Maybe<Scalars['Float']['output']>;
  special_price_type: SpecialPriceTypeEnum;
  stadium_id: Scalars['String']['output'];
  status: AcademyParticipantStatusEnum;
  updated_at: Scalars['Date']['output'];
};


export type AcademyParticipantAttendanceArgs = {
  AcademyEventAttendanceFindOptionsInput?: InputMaybe<AcademyEventAttendanceFindOptionsInput>;
  paginationInput?: InputMaybe<PaginationInput>;
};


export type AcademyParticipantInvoicesArgs = {
  academyInvoiceFindOptionsInput?: InputMaybe<AcademyInvoiceFindOptionsInput>;
  paginationInput?: InputMaybe<PaginationInput>;
};

export type AcademyParticipantFilterableFieldsEnum =
  | 'academy_group_id'
  | 'academy_guardian_id'
  | 'participated_group_id'
  | 'status';

export type AcademyParticipantFindOptionsInput = {
  attended_event_end_date_time?: InputMaybe<Scalars['Date']['input']>;
  attended_event_start_date_time?: InputMaybe<Scalars['Date']['input']>;
  filterOption?: InputMaybe<FilterAcademyParticipantInput>;
  filterOptions?: InputMaybe<Array<FilterAcademyParticipantInput>>;
  has_absence?: InputMaybe<Scalars['Boolean']['input']>;
  has_absence_after?: InputMaybe<Scalars['Date']['input']>;
  has_absence_before?: InputMaybe<Scalars['Date']['input']>;
  has_unpaid_invoice?: InputMaybe<Scalars['Boolean']['input']>;
  has_unpaid_invoice_month?: InputMaybe<Scalars['Int']['input']>;
  has_unpaid_invoice_types?: InputMaybe<Array<AcademyInvoiceTypeEnum>>;
  has_unpaid_invoice_year?: InputMaybe<Scalars['Int']['input']>;
  searchOption?: InputMaybe<SearchAcademyParticipantInput>;
  sortOption?: InputMaybe<SortAcademyParticipantInput>;
  sortOptions?: InputMaybe<Array<SortAcademyParticipantInput>>;
};

export type AcademyParticipantSearchableFieldsEnum =
  | 'guardian_identifier'
  | 'guardian_last_name'
  | 'guardian_name'
  | 'guardian_phone'
  | 'guardian_second_phone'
  | 'last_name'
  | 'name';

export type AcademyParticipantSortableFieldsEnum =
  | 'birth_date'
  | 'created_at'
  | 'guardian_last_name'
  | 'guardian_name'
  | 'last_name'
  | 'name'
  | 'status';

export type AcademyParticipantStatusEnum =
  | 'ACTIVE'
  | 'BLOCKED'
  | 'INACTIVE';

export type AcademyPresenceStatus =
  | 'ABSENT'
  | 'LEAVE'
  | 'PENDING'
  | 'PRESENT';

export type AcceptedAgesEnum =
  | 'ADULTS'
  | 'ALL'
  | 'KIDS';

export type AcceptedGendersEnum =
  | 'ALL'
  | 'FEMALES'
  | 'MALES';

export type AddPaymentInput = {
  issued_at?: InputMaybe<Scalars['Date']['input']>;
  model_id: Scalars['String']['input'];
  paid_amount: Scalars['Float']['input'];
  payment_method: PaymentMethodEnum;
};

export type AddTokenInput = {
  device_token: Scalars['String']['input'];
  platform: DevicePlatfomEnum;
};

export type AppHealth = {
  __typename?: 'AppHealth';
  date_is_valide?: Maybe<Scalars['Boolean']['output']>;
  maintenance_description?: Maybe<Scalars['String']['output']>;
  maintenance_for?: Maybe<AppMaintenanceForEnum>;
  maintenance_title?: Maybe<Scalars['String']['output']>;
  next_maintenance_end_date?: Maybe<Scalars['Date']['output']>;
  next_maintenance_start_date?: Maybe<Scalars['Date']['output']>;
  player_mobile_version: Scalars['String']['output'];
};

export type AppMaintenance = {
  __typename?: 'AppMaintenance';
  app_maintenance_id: Scalars['String']['output'];
  created_at: Scalars['Date']['output'];
  description?: Maybe<Scalars['String']['output']>;
  for: AppMaintenanceForEnum;
  planned_end_date: Scalars['Date']['output'];
  planned_start_date: Scalars['Date']['output'];
  status: AppMaintenanceStatusEnum;
  title?: Maybe<Scalars['String']['output']>;
  updated_at: Scalars['Date']['output'];
};

export type AppMaintenanceFilterableFieldsEnum =
  | 'for'
  | 'status'
  | 'title';

export type AppMaintenanceFindOptionsInput = {
  filterOption?: InputMaybe<FilterAppMaintenanceInput>;
  filterOptions?: InputMaybe<Array<FilterAppMaintenanceInput>>;
  searchOption?: InputMaybe<SearchAppMaintenanceInput>;
  sortOption?: InputMaybe<SortAppMaintenanceInput>;
  sortOptions?: InputMaybe<Array<SortAppMaintenanceInput>>;
};

export type AppMaintenanceForEnum =
  | 'API'
  | 'DASHBOARD';

export type AppMaintenanceSearchableFieldsEnum =
  | 'for'
  | 'status'
  | 'title';

export type AppMaintenanceSortableFieldsEnum =
  | 'for'
  | 'status'
  | 'title';

export type AppMaintenanceStatusEnum =
  | 'ACTIVE'
  | 'DRAFT';

export type AuthNextStepEnum =
  | 'EMAIL_VALIDATION'
  | 'PASS'
  | 'RESET_PASSWOD'
  | 'RESET_PASSWOD_FINISH'
  | 'TWO_FACTOR_AUTH';

export type CheckHealthInput = {
  current_date?: InputMaybe<Scalars['Date']['input']>;
};

export type Club = {
  __typename?: 'Club';
  abbreviation: Scalars['String']['output'];
  accepted_ages: AcceptedAgesEnum;
  accepted_genders: AcceptedGendersEnum;
  club_id: Scalars['String']['output'];
  created_at: Scalars['Date']['output'];
  description?: Maybe<Scalars['String']['output']>;
  logo?: Maybe<File>;
  my_participation_role?: Maybe<ParticipationRoleEnum>;
  my_participation_status?: Maybe<ParticipationStatusEnum>;
  name: Scalars['String']['output'];
  participations: PaginatedClubParticipation;
  relation_type: RelationTypeEnum;
  status: ClubStatusEnum;
  updated_at: Scalars['Date']['output'];
  visibility: VisibilityEnum;
};


export type ClubParticipationsArgs = {
  clubParticipationFindOptionsInput?: InputMaybe<ClubParticipationFindOptionsInput>;
  paginationInput?: InputMaybe<PaginationInput>;
};

export type ClubCursorPaginationInput = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
};

export type ClubFilterableFieldsEnum =
  | 'status';

export type ClubFindOptionsInput = {
  filterOption?: InputMaybe<FilterClubInput>;
  filterOptions?: InputMaybe<Array<FilterClubInput>>;
  searchOption?: InputMaybe<SearchClubInput>;
  sortOption?: InputMaybe<SortClubInput>;
  sortOptions?: InputMaybe<Array<SortClubInput>>;
};

export type ClubParticipation = {
  __typename?: 'ClubParticipation';
  club: Club;
  club_id: Scalars['String']['output'];
  created_at: Scalars['Date']['output'];
  invitation_direction?: Maybe<ParticipationInvitationDirectionEnum>;
  role: ParticipationRoleEnum;
  status: ParticipationStatusEnum;
  updated_at: Scalars['Date']['output'];
  user: User;
  user_id: Scalars['String']['output'];
};

export type ClubParticipationFilterableFieldsEnum =
  | 'invitation_direction'
  | 'user_name';

export type ClubParticipationFindOptionsInput = {
  filterOption?: InputMaybe<FilterClubParticipationInput>;
  filterOptions?: InputMaybe<Array<FilterClubParticipationInput>>;
  searchOption?: InputMaybe<SearchClubParticipationInput>;
  sortOption?: InputMaybe<SortClubParticipationInput>;
  sortOptions?: InputMaybe<Array<SortClubParticipationInput>>;
};

export type ClubParticipationSearchableFieldsEnum =
  | 'user_first_name'
  | 'user_last_name'
  | 'user_name';

export type ClubParticipationSortableFieldsEnum =
  | 'created_at'
  | 'invitation_direction'
  | 'status';

export type ClubSearchableFieldsEnum =
  | 'name';

export type ClubSortableFieldsEnum =
  | 'name';

export type ClubStatusEnum =
  | 'ACTIVE'
  | 'INACTIVE';

export type CoverSelectionInput = {
  file_id_or_index: Scalars['String']['input'];
  source: CoverSelectionSourceEnum;
};

export type CoverSelectionSourceEnum =
  | 'FILE_ID'
  | 'ORDER_INDEX';

export type CreateAcademyEventAttendanceInput = {
  academy_participant_id: Scalars['String']['input'];
  note?: InputMaybe<Scalars['String']['input']>;
  presence_status?: InputMaybe<AcademyPresenceStatus>;
  stadium_event_id: Scalars['String']['input'];
};

export type CreateAcademyGroupInput = {
  color?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
};

export type CreateAcademyGuardianInput = {
  email?: InputMaybe<Scalars['String']['input']>;
  first_name?: InputMaybe<Scalars['String']['input']>;
  identifier: Scalars['String']['input'];
  job?: InputMaybe<Scalars['String']['input']>;
  last_name?: InputMaybe<Scalars['String']['input']>;
  note?: InputMaybe<Scalars['String']['input']>;
  phone?: InputMaybe<Scalars['String']['input']>;
  second_phone?: InputMaybe<Scalars['String']['input']>;
  user_id?: InputMaybe<Scalars['String']['input']>;
};

export type CreateAcademyInvoiceInput = {
  academy_outfit_id?: InputMaybe<Scalars['String']['input']>;
  academy_outfit_variant_id?: InputMaybe<Scalars['String']['input']>;
  academy_participant_id: Scalars['String']['input'];
  amount_to_pay: Scalars['Float']['input'];
  is_delivered?: InputMaybe<Scalars['Boolean']['input']>;
  month?: InputMaybe<Scalars['Int']['input']>;
  payment_status?: InputMaybe<PaymentStatusEnum>;
  to_pay_before: Scalars['Date']['input'];
  type: AcademyInvoiceTypeEnum;
  year?: InputMaybe<Scalars['Int']['input']>;
};

export type CreateAcademyOutfitInput = {
  description?: InputMaybe<Scalars['String']['input']>;
  image?: InputMaybe<Scalars['Upload']['input']>;
  price: Scalars['Float']['input'];
  title?: InputMaybe<Scalars['String']['input']>;
};

export type CreateAcademyOutfitVariantInput = {
  academy_outfit_id: Scalars['String']['input'];
  price: Scalars['Float']['input'];
  size: Scalars['String']['input'];
  stock: Scalars['Int']['input'];
};

export type CreateAcademyParticipantInput = {
  academy_group_id?: InputMaybe<Scalars['String']['input']>;
  academy_guardian_id?: InputMaybe<Scalars['String']['input']>;
  birth_date: Scalars['Date']['input'];
  gender: GenderEnum;
  image?: InputMaybe<Scalars['Upload']['input']>;
  last_name?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  note?: InputMaybe<Scalars['String']['input']>;
  special_price?: InputMaybe<Scalars['Float']['input']>;
  special_price_type?: InputMaybe<SpecialPriceTypeEnum>;
  status?: InputMaybe<AcademyParticipantStatusEnum>;
};

export type CreateBatchStadiumEventInput = {
  coach_id?: InputMaybe<Scalars['String']['input']>;
  cocoach_id?: InputMaybe<Scalars['String']['input']>;
  end_date_time: Scalars['Date']['input'];
  start_date_time: Scalars['Date']['input'];
  turf_id: Scalars['String']['input'];
};

export type CreateClubInput = {
  abbreviation: Scalars['String']['input'];
  accepted_ages?: InputMaybe<AcceptedAgesEnum>;
  accepted_genders?: InputMaybe<AcceptedGendersEnum>;
  description?: InputMaybe<Scalars['String']['input']>;
  logo_image?: InputMaybe<Scalars['Upload']['input']>;
  name: Scalars['String']['input'];
  relation_type?: InputMaybe<RelationTypeEnum>;
  visibility?: InputMaybe<VisibilityEnum>;
};

export type CreateClubInvitationInput = {
  club_id: Scalars['String']['input'];
  member_id: Scalars['String']['input'];
};

export type CreateClubJoinRequestInput = {
  club_id: Scalars['String']['input'];
};

export type CreateMatchInput = {
  accepted_ages?: InputMaybe<AcceptedAgesEnum>;
  accepted_genders?: InputMaybe<AcceptedGendersEnum>;
  club_A_id?: InputMaybe<Scalars['String']['input']>;
  club_B_id?: InputMaybe<Scalars['String']['input']>;
  end_date_time: Scalars['Date']['input'];
  name?: InputMaybe<Scalars['String']['input']>;
  stadium_event_id?: InputMaybe<Scalars['String']['input']>;
  start_date_time: Scalars['Date']['input'];
  visibility?: InputMaybe<VisibilityEnum>;
};

export type CreateMatchReservationInput = {
  description?: InputMaybe<Scalars['String']['input']>;
  end_date_time: Scalars['Date']['input'];
  name?: InputMaybe<Scalars['String']['input']>;
  payment_gateway?: InputMaybe<PaymentGatewayEnum>;
  stadium_id: Scalars['String']['input'];
  start_date_time: Scalars['Date']['input'];
  turf_id: Scalars['String']['input'];
};

export type CreateStadiumAddressInput = {
  custom_value?: InputMaybe<Scalars['String']['input']>;
  latitude?: InputMaybe<Scalars['Float']['input']>;
  longitude?: InputMaybe<Scalars['Float']['input']>;
  post_code?: InputMaybe<Scalars['String']['input']>;
};

export type CreateStadiumBillInput = {
  amount_to_pay: Scalars['Float']['input'];
  month?: InputMaybe<Scalars['Int']['input']>;
  payment_status?: InputMaybe<PaymentStatusEnum>;
  stadium_employment_id?: InputMaybe<Scalars['String']['input']>;
  to_pay_before?: InputMaybe<Scalars['Date']['input']>;
  type: StadiumBillTypeEnum;
  year?: InputMaybe<Scalars['Int']['input']>;
};

export type CreateStadiumEmploymentInput = {
  bill_id?: InputMaybe<Scalars['String']['input']>;
  is_active?: InputMaybe<Scalars['Boolean']['input']>;
  optional_email?: InputMaybe<Scalars['String']['input']>;
  optional_identifier?: InputMaybe<Scalars['String']['input']>;
  optional_last_name?: InputMaybe<Scalars['String']['input']>;
  optional_name?: InputMaybe<Scalars['String']['input']>;
  optional_phone_number?: InputMaybe<Scalars['String']['input']>;
  salary?: InputMaybe<Scalars['Float']['input']>;
  stadium_role_id?: InputMaybe<Scalars['String']['input']>;
  user_id?: InputMaybe<Scalars['String']['input']>;
};

export type CreateStadiumEventInput = {
  academy_group_id?: InputMaybe<Scalars['String']['input']>;
  amount_to_pay?: InputMaybe<Scalars['Float']['input']>;
  amount_to_pay_without_discount?: InputMaybe<Scalars['Float']['input']>;
  client_optional_name?: InputMaybe<Scalars['String']['input']>;
  client_optional_phone?: InputMaybe<Scalars['String']['input']>;
  coach_id?: InputMaybe<Scalars['String']['input']>;
  cocoach_id?: InputMaybe<Scalars['String']['input']>;
  created_for_id?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  end_date_time: Scalars['Date']['input'];
  issued_at?: InputMaybe<Scalars['Date']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  paid_amount?: InputMaybe<Scalars['Float']['input']>;
  payment_method?: InputMaybe<PaymentMethodEnum>;
  stadium_event_group_id?: InputMaybe<Scalars['String']['input']>;
  stadium_event_type: StadiumEventTypeEnum;
  start_date_time: Scalars['Date']['input'];
  turf_id: Scalars['String']['input'];
};

export type CreateStadiumEventWithGroupInput = {
  academy_group_id?: InputMaybe<Scalars['String']['input']>;
  amount_to_pay?: InputMaybe<Scalars['Float']['input']>;
  amount_to_pay_without_discount?: InputMaybe<Scalars['Float']['input']>;
  client_optional_name?: InputMaybe<Scalars['String']['input']>;
  client_optional_phone?: InputMaybe<Scalars['String']['input']>;
  created_for_id?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  estimated_events_count: Scalars['Int']['input'];
  events: Array<CreateBatchStadiumEventInput>;
  issued_at?: InputMaybe<Scalars['Date']['input']>;
  paid_amount?: InputMaybe<Scalars['Float']['input']>;
  payment_method?: InputMaybe<PaymentMethodEnum>;
  title?: InputMaybe<Scalars['String']['input']>;
  type: StadiumEventGroupTypeEnum;
};

export type CreateStadiumInput = {
  academy_insurance_price?: InputMaybe<Scalars['Float']['input']>;
  academy_monthly_price?: InputMaybe<Scalars['Float']['input']>;
  academy_registration_fee?: InputMaybe<Scalars['Float']['input']>;
  address: CreateStadiumAddressInput;
  closing_time?: InputMaybe<Scalars['Date']['input']>;
  cover_selection?: InputMaybe<CoverSelectionInput>;
  description?: InputMaybe<Scalars['String']['input']>;
  email?: InputMaybe<Scalars['String']['input']>;
  images?: InputMaybe<Array<Scalars['Upload']['input']>>;
  is_yearly_registration?: InputMaybe<Scalars['Boolean']['input']>;
  logo?: InputMaybe<Scalars['Upload']['input']>;
  max_allowed_absences?: InputMaybe<Scalars['Int']['input']>;
  name: Scalars['String']['input'];
  opening_time?: InputMaybe<Scalars['Date']['input']>;
  phone?: InputMaybe<Scalars['String']['input']>;
  session_duration_in_seconds?: InputMaybe<Scalars['Int']['input']>;
  show_short_sessions?: InputMaybe<Scalars['Boolean']['input']>;
  turf_details: CreateTurfWithStadiumInput;
  type?: InputMaybe<StadiumTypeEnum>;
  user_id: Scalars['String']['input'];
};

export type CreateStadiumRoleInput = {
  description?: InputMaybe<Scalars['String']['input']>;
  name: Scalars['String']['input'];
  permissions_ids?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type CreateTurfInput = {
  description?: InputMaybe<Scalars['String']['input']>;
  length?: InputMaybe<Scalars['Float']['input']>;
  name: Scalars['String']['input'];
  players_capacity?: InputMaybe<Scalars['Int']['input']>;
  price?: InputMaybe<Scalars['Float']['input']>;
  stadium_id: Scalars['String']['input'];
  type?: InputMaybe<TurfTypeEnum>;
  width?: InputMaybe<Scalars['Float']['input']>;
};

export type CreateTurfWithStadiumInput = {
  description?: InputMaybe<Scalars['String']['input']>;
  length?: InputMaybe<Scalars['Float']['input']>;
  name: Scalars['String']['input'];
  players_capacity?: InputMaybe<Scalars['Int']['input']>;
  price?: InputMaybe<Scalars['Float']['input']>;
  type?: InputMaybe<TurfTypeEnum>;
  width?: InputMaybe<Scalars['Float']['input']>;
};

export type CurrentStadiumStatsInput = {
  end?: InputMaybe<Scalars['Date']['input']>;
  start?: InputMaybe<Scalars['Date']['input']>;
  unit?: InputMaybe<StatsUnitEnum>;
};

export type CursorMeta = {
  __typename?: 'CursorMeta';
  endCursor?: Maybe<Scalars['String']['output']>;
  hasNextPage: Scalars['Boolean']['output'];
  hasPreviousPage: Scalars['Boolean']['output'];
  startCursor?: Maybe<Scalars['String']['output']>;
};

export type CursorPaginatedClub = {
  __typename?: 'CursorPaginatedClub';
  cursorMeta: CursorMeta;
  data: Array<Club>;
};

export type CursorPaginatedStadiumEvent = {
  __typename?: 'CursorPaginatedStadiumEvent';
  cursorMeta: CursorMeta;
  data: Array<StadiumEvent>;
};

export type DeleteAccountInput = {
  password: Scalars['String']['input'];
};

export type Device = {
  __typename?: 'Device';
  created_at: Scalars['Date']['output'];
  device_id: Scalars['String']['output'];
  device_token: Scalars['String']['output'];
  platform: DevicePlatfomEnum;
  updated_at: Scalars['Date']['output'];
  user_agent: Scalars['String']['output'];
  user_id: Scalars['String']['output'];
};

export type DevicePlatfomEnum =
  | 'ANDROID'
  | 'IOS'
  | 'WEB';

export type Email = {
  __typename?: 'Email';
  created_at: Scalars['Date']['output'];
  email_id: Scalars['String']['output'];
  email_value: Scalars['String']['output'];
  is_validated: Scalars['Boolean']['output'];
  updated_at: Scalars['Date']['output'];
  user_id: Scalars['String']['output'];
};

export type EventSession = {
  __typename?: 'EventSession';
  end_date_time: Scalars['Date']['output'];
  is_available: Scalars['Boolean']['output'];
  is_available_in_other_turfs: Scalars['Boolean']['output'];
  is_current_user_participated: Scalars['Boolean']['output'];
  start_date_time: Scalars['Date']['output'];
};

export type File = {
  __typename?: 'File';
  created_at: Scalars['Date']['output'];
  file_id: Scalars['String']['output'];
  original_name: Scalars['String']['output'];
  type: FileTypeEnum;
  updated_at: Scalars['Date']['output'];
  url: Scalars['String']['output'];
  usage?: Maybe<FileUsageEnum>;
};

export type FileFilterableFieldsEnum =
  | 'model'
  | 'storage_platform'
  | 'type';

export type FileFindOptionsInput = {
  filterOption?: InputMaybe<FilterFileInput>;
  filterOptions?: InputMaybe<Array<FilterFileInput>>;
  searchOption?: InputMaybe<SearchFileInput>;
  sortOption?: InputMaybe<SortFileInput>;
  sortOptions?: InputMaybe<Array<SortFileInput>>;
};

export type FileSearchableFieldsEnum =
  | 'original_name';

export type FileSortableFieldsEnum =
  | 'model'
  | 'storage_platform'
  | 'type';

export type FileTypeEnum =
  | 'IMAGE';

export type FileUsageEnum =
  | 'ACADEMY_OUTFIT_IMAGE'
  | 'ACADEMY_PARTICIPANT_IMAGE'
  | 'CLUB_LOGO'
  | 'PROFILE_IMAGE'
  | 'STADIUM_IMAGE'
  | 'STADIUM_LOGO';

export type FilterAcademyEventAttendanceInput = {
  field?: InputMaybe<AcademyEventAttendanceFilterableFieldsEnum>;
  values?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type FilterAcademyGroupInput = {
  field?: InputMaybe<AcademyGroupFilterableFieldsEnum>;
  values?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type FilterAcademyGuardianInput = {
  field?: InputMaybe<AcademyGuardianFilterableFieldsEnum>;
  values?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type FilterAcademyInvoiceInput = {
  field?: InputMaybe<AcademyInvoiceFilterableFieldsEnum>;
  values?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type FilterAcademyOutfitInput = {
  field?: InputMaybe<AcademyOutfitFilterableFieldsEnum>;
  values?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type FilterAcademyOutfitVariantInput = {
  field?: InputMaybe<AcademyOutfitVariantFilterableFieldsEnum>;
  values?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type FilterAcademyParticipantInput = {
  field?: InputMaybe<AcademyParticipantFilterableFieldsEnum>;
  values?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type FilterAppMaintenanceInput = {
  field?: InputMaybe<AppMaintenanceFilterableFieldsEnum>;
  values?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type FilterClubInput = {
  field?: InputMaybe<ClubFilterableFieldsEnum>;
  values?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type FilterClubParticipationInput = {
  field?: InputMaybe<ClubParticipationFilterableFieldsEnum>;
  values?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type FilterFileInput = {
  field?: InputMaybe<FileFilterableFieldsEnum>;
  values?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type FilterLinkedAccountInput = {
  field?: InputMaybe<LinkedAccountFilterableFieldsEnum>;
  values?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type FilterMatchInput = {
  field?: InputMaybe<MatchFilterableFieldsEnum>;
  values?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type FilterNotificationInput = {
  field?: InputMaybe<NotificationFilterableFieldsEnum>;
  values?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type FilterSessionsInput = {
  end_date_time: Scalars['Date']['input'];
  stadium_id: Scalars['String']['input'];
  start_date_time: Scalars['Date']['input'];
  turf_id: Scalars['String']['input'];
};

export type FilterStadiumBillInput = {
  field?: InputMaybe<StadiumBillFilterableFieldsEnum>;
  values?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type FilterStadiumEmploymentInput = {
  field?: InputMaybe<StadiumEmploymentFilterableFieldsEnum>;
  values?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type FilterStadiumEventGroupInput = {
  field?: InputMaybe<StadiumEventGroupFilterableFieldsEnum>;
  values?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type FilterStadiumEventInput = {
  field?: InputMaybe<StadiumEventFilterableFieldsEnum>;
  values?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type FilterStadiumInput = {
  field?: InputMaybe<StadiumFilterableFieldsEnum>;
  values?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type FilterStadiumPermissionInput = {
  field?: InputMaybe<StadiumPermissionFilterableFieldsEnum>;
  values?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type FilterStadiumRoleInput = {
  field?: InputMaybe<StadiumRoleFilterableFieldsEnum>;
  values?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type FilterStadiumTransactionInput = {
  field?: InputMaybe<StadiumTransactionFilterableFieldsEnum>;
  values?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type FilterTurfInput = {
  field?: InputMaybe<TurfFilterableFieldsEnum>;
  values?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type FilterUserInput = {
  field?: InputMaybe<UserFilterableFieldsEnum>;
  values?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type FindStadiumByLocationInput = {
  distance_in_km?: InputMaybe<Scalars['Float']['input']>;
  latitude: Scalars['Float']['input'];
  longtitude: Scalars['Float']['input'];
  name?: InputMaybe<Scalars['String']['input']>;
};

export type ForgotPasswordByEmailInput = {
  email: Scalars['String']['input'];
};

export type ForgotPasswordByUserNameInput = {
  user_name: Scalars['String']['input'];
};

export type GenderEnum =
  | 'FEMALE'
  | 'MALE';

export type LinkedAccount = {
  __typename?: 'LinkedAccount';
  created_at: Scalars['Date']['output'];
  email: Scalars['String']['output'];
  external_id: Scalars['String']['output'];
  first_name: Scalars['String']['output'];
  last_name: Scalars['String']['output'];
  linked_account_id: Scalars['String']['output'];
  provider: LinkedAccountProviderEnum;
  updated_at: Scalars['Date']['output'];
  user_id: Scalars['String']['output'];
};

export type LinkedAccountFilterableFieldsEnum =
  | 'provider';

export type LinkedAccountFindOptionsInput = {
  filterOption?: InputMaybe<FilterLinkedAccountInput>;
  filterOptions?: InputMaybe<Array<FilterLinkedAccountInput>>;
  searchOption?: InputMaybe<SearchLinkedAccountInput>;
  sortOption?: InputMaybe<SortLinkedAccountInput>;
  sortOptions?: InputMaybe<Array<SortLinkedAccountInput>>;
};

export type LinkedAccountProviderEnum =
  | 'GOOGLE';

export type LinkedAccountSearchableFieldsEnum =
  | 'email';

export type LinkedAccountSortableFieldsEnum =
  | 'email';

export type LogoutInput = {
  device_token?: InputMaybe<Scalars['String']['input']>;
  refresh_token: Scalars['String']['input'];
};

export type Match = {
  __typename?: 'Match';
  accepted_ages: AcceptedAgesEnum;
  accepted_genders: AcceptedGendersEnum;
  club_A_id?: Maybe<Scalars['String']['output']>;
  club_B_id?: Maybe<Scalars['String']['output']>;
  created_at: Scalars['Date']['output'];
  end_date_time?: Maybe<Scalars['Date']['output']>;
  match_id: Scalars['String']['output'];
  name: Scalars['String']['output'];
  start_date_time?: Maybe<Scalars['Date']['output']>;
  status: MatchStatusEnum;
  updated_at: Scalars['Date']['output'];
  user_id: Scalars['String']['output'];
  visibility: VisibilityEnum;
};

export type MatchFilterableFieldsEnum =
  | 'status';

export type MatchFindOptionsInput = {
  filterOption?: InputMaybe<FilterMatchInput>;
  filterOptions?: InputMaybe<Array<FilterMatchInput>>;
  searchOption?: InputMaybe<SearchMatchInput>;
  sortOption?: InputMaybe<SortMatchInput>;
  sortOptions?: InputMaybe<Array<SortMatchInput>>;
};

export type MatchSearchableFieldsEnum =
  | 'name';

export type MatchSortableFieldsEnum =
  | 'name';

export type MatchStatusEnum =
  | 'ACTIVE'
  | 'CANCELED'
  | 'ENDED'
  | 'INACTIVE';

export type MobileHome = {
  __typename?: 'MobileHome';
  clubs: Array<Club>;
  matches: Array<Match>;
  stadiums: Array<Stadium>;
};

export type Mutation = {
  __typename?: 'Mutation';
  acceptClubInvite: ClubParticipation;
  acceptClubJoinRequest: ClubParticipation;
  activateAppMaintenance: AppMaintenance;
  addManualPaymentToEvent: StadiumEvent;
  addManualPaymentToEventGroup: StadiumEventGroup;
  addPaymentAcademyInvoice: AcademyInvoice;
  addPaymentStadiumEmployment: StadiumEmployment;
  addToken: Device;
  cancelClubInvite: ClubParticipation;
  cancelClubJoinRequest: ClubParticipation;
  cancelStadiumEventGroup: StadiumEventGroup;
  cancelStadiumTransaction: StadiumTransaction;
  createAcademyEventAttendance: AcademyEventAttendance;
  createAcademyGroup: AcademyGroup;
  createAcademyGuardian: AcademyGuardian;
  createAcademyInvoice: AcademyInvoice;
  createAcademyOutfit: AcademyOutfit;
  createAcademyOutfitVariant: AcademyOutfitVariant;
  createAcademyParticipant: AcademyParticipant;
  createClub: Club;
  createCoach: StadiumEmployment;
  createInvitationClub: ClubParticipation;
  createMatch: Match;
  createMatchReservation: StadiumEvent;
  createStadium: Stadium;
  createStadiumBill: StadiumBill;
  createStadiumEmployment: StadiumEmployment;
  createStadiumEvent: StadiumEvent;
  createStadiumEventWithGroup: StadiumEventGroup;
  createStadiumRole: StadiumRole;
  createTurf: Turf;
  deactivateAppMaintenance: AppMaintenance;
  deleteAcademyEventAttendance: AcademyEventAttendance;
  deleteAcademyGroup: AcademyGroup;
  deleteAcademyGuardian: AcademyGuardian;
  deleteAcademyInvoice: AcademyInvoice;
  deleteAcademyOutfit: AcademyOutfit;
  deleteAcademyOutfitVariant: AcademyOutfitVariant;
  deleteAcademyParticipant: AcademyParticipant;
  deleteAppMaintenance: AppMaintenance;
  deleteMyAccount: User;
  deleteStadium: Stadium;
  deleteStadiumBill: StadiumBill;
  deleteStadiumEmployment: StadiumEmployment;
  deleteStadiumEvent: StadiumEvent;
  deleteStadiumEventGroup: StadiumEventGroup;
  deleteStadiumRole: StadiumRole;
  deleteStadiumTransaction: StadiumTransaction;
  deleteTurf: Turf;
  deleteUser: User;
  forgotPasswordByEmail: SignedIn;
  forgotPasswordByUserName: SignedIn;
  leaveClub: ClubParticipation;
  logout: OperationStatus;
  makeDefaultStadium: Stadium;
  markAllReadNotifications: OperationStatus;
  markReadNotification: Notification;
  playerSignUp: SignedIn;
  reSendOtp: SignedIn;
  refreshToken: SignedIn;
  registerStadium: Stadium;
  rejectClubInvite: ClubParticipation;
  rejectClubJoinRequest: ClubParticipation;
  removeClubParticipant: ClubParticipation;
  requestJoinClub: ClubParticipation;
  resetPassword: SignedIn;
  sellOutfitToParticipant: AcademyInvoice;
  signInEmail: SignedIn;
  signInGoogle: SignedIn;
  signInUserName: SignedIn;
  switchStadium: SignedIn;
  updateAcademyEventAttendance: AcademyEventAttendance;
  updateAcademyGroup: AcademyGroup;
  updateAcademyGuardian: AcademyGuardian;
  updateAcademyInvoice: AcademyInvoice;
  updateAcademyOutfit: AcademyOutfit;
  updateAcademyOutfitVariant: AcademyOutfitVariant;
  updateAcademyParticipant: AcademyParticipant;
  updateClub: Club;
  updateCoach: StadiumEmployment;
  updateMatch: Match;
  updateMyStadium: Stadium;
  updateMyTurfStatus: Turf;
  updatePassword: SignedIn;
  updateProfile: User;
  updateStadium: Stadium;
  updateStadiumBill: StadiumBill;
  updateStadiumEmployment: StadiumEmployment;
  updateStadiumEvent: StadiumEvent;
  updateStadiumEventGroup: StadiumEventGroup;
  updateStadiumEventStatus: StadiumEvent;
  updateStadiumRole: StadiumRole;
  updateStadiumStatus: Stadium;
  updateStadiumTransaction: StadiumTransaction;
  updateTurf: Turf;
  updateTurfStatus: Turf;
  validateOtp: SignedIn;
};


export type MutationAcceptClubInviteArgs = {
  uniqueInput: UniqueInput;
};


export type MutationAcceptClubJoinRequestArgs = {
  acceptClubJoinRequestInput: UpdateClubJoinRequestInput;
};


export type MutationActivateAppMaintenanceArgs = {
  uniqueInput: UniqueInput;
};


export type MutationAddManualPaymentToEventArgs = {
  addPaymentStadiumEventInput: AddPaymentInput;
};


export type MutationAddManualPaymentToEventGroupArgs = {
  addPaymentStadiumEventGroupInput: AddPaymentInput;
};


export type MutationAddPaymentAcademyInvoiceArgs = {
  addPaymentInput: AddPaymentInput;
};


export type MutationAddPaymentStadiumEmploymentArgs = {
  addPaymentStadiumEmploymentInput: AddPaymentInput;
};


export type MutationAddTokenArgs = {
  addTokenInput: AddTokenInput;
};


export type MutationCancelClubInviteArgs = {
  cancelClubInviteInput: UpdateClubJoinRequestInput;
};


export type MutationCancelClubJoinRequestArgs = {
  uniqueInput: UniqueInput;
};


export type MutationCancelStadiumEventGroupArgs = {
  uniqueInput: UniqueInput;
};


export type MutationCancelStadiumTransactionArgs = {
  uniqueInput: UniqueInput;
};


export type MutationCreateAcademyEventAttendanceArgs = {
  createAcademyEventAttendanceInput: CreateAcademyEventAttendanceInput;
};


export type MutationCreateAcademyGroupArgs = {
  createAcademyGroupInput: CreateAcademyGroupInput;
};


export type MutationCreateAcademyGuardianArgs = {
  createAcademyGuardianInput: CreateAcademyGuardianInput;
};


export type MutationCreateAcademyInvoiceArgs = {
  createAcademyInvoiceInput: CreateAcademyInvoiceInput;
};


export type MutationCreateAcademyOutfitArgs = {
  createAcademyOutfitInput: CreateAcademyOutfitInput;
};


export type MutationCreateAcademyOutfitVariantArgs = {
  createAcademyOutfitVariantInput: CreateAcademyOutfitVariantInput;
};


export type MutationCreateAcademyParticipantArgs = {
  createAcademyParticipantInput: CreateAcademyParticipantInput;
};


export type MutationCreateClubArgs = {
  createClubInput: CreateClubInput;
};


export type MutationCreateCoachArgs = {
  createStadiumEmploymentInput: CreateStadiumEmploymentInput;
};


export type MutationCreateInvitationClubArgs = {
  createClubInvitationInput: CreateClubInvitationInput;
};


export type MutationCreateMatchArgs = {
  createMatchInput: CreateMatchInput;
};


export type MutationCreateMatchReservationArgs = {
  createMatchReservationInput: CreateMatchReservationInput;
};


export type MutationCreateStadiumArgs = {
  createStadiumInput: CreateStadiumInput;
};


export type MutationCreateStadiumBillArgs = {
  createStadiumBillInput: CreateStadiumBillInput;
};


export type MutationCreateStadiumEmploymentArgs = {
  createStadiumEmploymentInput: CreateStadiumEmploymentInput;
};


export type MutationCreateStadiumEventArgs = {
  createStadiumEventInput: CreateStadiumEventInput;
};


export type MutationCreateStadiumEventWithGroupArgs = {
  createStadiumEventWithGroupInput: CreateStadiumEventWithGroupInput;
};


export type MutationCreateStadiumRoleArgs = {
  createStadiumRoleInput: CreateStadiumRoleInput;
};


export type MutationCreateTurfArgs = {
  createTurfInput: CreateTurfInput;
};


export type MutationDeactivateAppMaintenanceArgs = {
  uniqueInput: UniqueInput;
};


export type MutationDeleteAcademyEventAttendanceArgs = {
  uniqueInput: UniqueInput;
};


export type MutationDeleteAcademyGroupArgs = {
  uniqueInput: UniqueInput;
};


export type MutationDeleteAcademyGuardianArgs = {
  uniqueInput: UniqueInput;
};


export type MutationDeleteAcademyInvoiceArgs = {
  uniqueInput: UniqueInput;
};


export type MutationDeleteAcademyOutfitArgs = {
  uniqueInput: UniqueInput;
};


export type MutationDeleteAcademyOutfitVariantArgs = {
  uniqueInput: UniqueInput;
};


export type MutationDeleteAcademyParticipantArgs = {
  uniqueInput: UniqueInput;
};


export type MutationDeleteAppMaintenanceArgs = {
  uniqueInput: UniqueInput;
};


export type MutationDeleteMyAccountArgs = {
  deleteAccountInput: DeleteAccountInput;
};


export type MutationDeleteStadiumArgs = {
  uniqueInput: UniqueInput;
};


export type MutationDeleteStadiumBillArgs = {
  uniqueInput: UniqueInput;
};


export type MutationDeleteStadiumEmploymentArgs = {
  uniqueInput: UniqueInput;
};


export type MutationDeleteStadiumEventArgs = {
  uniqueInput: UniqueInput;
};


export type MutationDeleteStadiumEventGroupArgs = {
  uniqueInput: UniqueInput;
};


export type MutationDeleteStadiumRoleArgs = {
  uniqueInput: UniqueInput;
};


export type MutationDeleteStadiumTransactionArgs = {
  uniqueInput: UniqueInput;
};


export type MutationDeleteTurfArgs = {
  uniqueInput: UniqueInput;
};


export type MutationDeleteUserArgs = {
  uniqueInput: UniqueInput;
};


export type MutationForgotPasswordByEmailArgs = {
  forgotPasswordByEmailInput: ForgotPasswordByEmailInput;
};


export type MutationForgotPasswordByUserNameArgs = {
  forgotPasswordByUserNameInput: ForgotPasswordByUserNameInput;
};


export type MutationLeaveClubArgs = {
  uniqueInput: UniqueInput;
};


export type MutationLogoutArgs = {
  logoutInput: LogoutInput;
};


export type MutationMakeDefaultStadiumArgs = {
  uniqueInput: UniqueInput;
};


export type MutationMarkReadNotificationArgs = {
  uniqueInput: UniqueInput;
};


export type MutationPlayerSignUpArgs = {
  playerSignUpInput: PlayerSignUpInput;
};


export type MutationRefreshTokenArgs = {
  refreshTokenInput: RefreshTokenInput;
};


export type MutationRegisterStadiumArgs = {
  registerStadiumInput: RegisterStadiumInput;
};


export type MutationRejectClubInviteArgs = {
  uniqueInput: UniqueInput;
};


export type MutationRejectClubJoinRequestArgs = {
  rejectClubJoinRequestInput: UpdateClubJoinRequestInput;
};


export type MutationRemoveClubParticipantArgs = {
  removeParticipantInput: UpdateClubJoinRequestInput;
};


export type MutationRequestJoinClubArgs = {
  createClubJoinRequestInput: CreateClubJoinRequestInput;
};


export type MutationResetPasswordArgs = {
  resetPasswordInput: ResetPasswordInput;
};


export type MutationSellOutfitToParticipantArgs = {
  sellOutfitToParticipantInput: SellOutfitToParticipantInput;
};


export type MutationSignInEmailArgs = {
  signInEmailInput: SignInEmailInput;
};


export type MutationSignInGoogleArgs = {
  signInGoogleInput: SignInGoogleInput;
};


export type MutationSignInUserNameArgs = {
  signInUserNameInput: SignInUserNameInput;
};


export type MutationSwitchStadiumArgs = {
  switchStadiumInput: SwitchStadiumInput;
};


export type MutationUpdateAcademyEventAttendanceArgs = {
  updateAcademyEventAttendanceInput: UpdateAcademyEventAttendanceInput;
};


export type MutationUpdateAcademyGroupArgs = {
  updateAcademyGroupInput: UpdateAcademyGroupInput;
};


export type MutationUpdateAcademyGuardianArgs = {
  updateAcademyGuardianInput: UpdateAcademyGuardianInput;
};


export type MutationUpdateAcademyInvoiceArgs = {
  updateAcademyInvoiceInput: UpdateAcademyInvoiceInput;
};


export type MutationUpdateAcademyOutfitArgs = {
  updateAcademyOutfitInput: UpdateAcademyOutfitInput;
};


export type MutationUpdateAcademyOutfitVariantArgs = {
  updateAcademyOutfitVariantInput: UpdateAcademyOutfitVariantInput;
};


export type MutationUpdateAcademyParticipantArgs = {
  updateAcademyParticipantInput: UpdateAcademyParticipantInput;
};


export type MutationUpdateClubArgs = {
  updateClubInput: UpdateClubInput;
};


export type MutationUpdateCoachArgs = {
  updateStadiumEmploymentInput: UpdateStadiumEmploymentInput;
};


export type MutationUpdateMatchArgs = {
  updateMatchInput: UpdateMatchInput;
};


export type MutationUpdateMyStadiumArgs = {
  updateStadiumInput: UpdateStadiumInput;
};


export type MutationUpdateMyTurfStatusArgs = {
  uniqueInput: UniqueInput;
};


export type MutationUpdatePasswordArgs = {
  updatePasswordInput: UpdatePasswordInput;
};


export type MutationUpdateProfileArgs = {
  updateProfileInput: UpdateProfileInput;
};


export type MutationUpdateStadiumArgs = {
  updateStadiumInput: UpdateStadiumInput;
};


export type MutationUpdateStadiumBillArgs = {
  updateStadiumBillInput: UpdateStadiumBillInput;
};


export type MutationUpdateStadiumEmploymentArgs = {
  updateStadiumEmploymentInput: UpdateStadiumEmploymentInput;
};


export type MutationUpdateStadiumEventArgs = {
  updateStadiumEventInput: UpdateStadiumEventInput;
};


export type MutationUpdateStadiumEventGroupArgs = {
  updateStadiumEventGroupInput: UpdateStadiumEventGroupInput;
};


export type MutationUpdateStadiumEventStatusArgs = {
  updateStadiumEventStatusInput: UpdateStadiumEventStatusInput;
};


export type MutationUpdateStadiumRoleArgs = {
  updateStadiumRoleInput: UpdateStadiumRoleInput;
};


export type MutationUpdateStadiumStatusArgs = {
  updateStadiumStatusInput: UpdateStadiumStatusInput;
};


export type MutationUpdateStadiumTransactionArgs = {
  updateStadiumTransactionInput: UpdateStadiumTransactionInput;
};


export type MutationUpdateTurfArgs = {
  updateTurfInput: UpdateTurfInput;
};


export type MutationUpdateTurfStatusArgs = {
  uniqueInput: UniqueInput;
};


export type MutationValidateOtpArgs = {
  otpValidationInput: OtpValidationInput;
};

export type NetIncomeGroup = {
  __typename?: 'NetIncomeGroup';
  day?: Maybe<Scalars['Int']['output']>;
  hour?: Maybe<Scalars['Int']['output']>;
  month?: Maybe<Scalars['Int']['output']>;
  net_income: Scalars['Float']['output'];
  total_income: Scalars['Float']['output'];
  total_outcome: Scalars['Float']['output'];
  year?: Maybe<Scalars['Int']['output']>;
};

export type Notification = {
  __typename?: 'Notification';
  action: NotificationActionEnum;
  actor?: Maybe<User>;
  actor_id?: Maybe<Scalars['String']['output']>;
  club?: Maybe<Club>;
  club_id?: Maybe<Scalars['String']['output']>;
  created_at: Scalars['Date']['output'];
  message?: Maybe<Scalars['String']['output']>;
  notification_id: Scalars['String']['output'];
  receiver?: Maybe<User>;
  receiver_id: Scalars['String']['output'];
  stadium_event?: Maybe<StadiumEvent>;
  stadium_event_id?: Maybe<Scalars['String']['output']>;
  status: NotificationStatusEnum;
  title?: Maybe<Scalars['String']['output']>;
  updated_at: Scalars['Date']['output'];
};

export type NotificationActionEnum =
  | 'CLUB_INVITE'
  | 'CLUB_INVITE_ACCEPT'
  | 'CLUB_JOIN_REQUEST'
  | 'CLUB_JOIN_REQUEST_ACCEPT'
  | 'MATCH_RESERVATION_ACCEPT'
  | 'MATCH_RESERVATION_REJECT'
  | 'MATCH_RESERVATION_REQUEST'
  | 'OTHER'
  | 'RESERVATION_ACCEPT'
  | 'RESERVATION_CREATE'
  | 'RESERVATION_REJECT'
  | 'RESERVATION_STALED';

export type NotificationFilterableFieldsEnum =
  | 'action'
  | 'status';

export type NotificationFindOptionsInput = {
  filterOption?: InputMaybe<FilterNotificationInput>;
  filterOptions?: InputMaybe<Array<FilterNotificationInput>>;
  searchOption?: InputMaybe<SearchNotificationInput>;
  sortOption?: InputMaybe<SortNotificationInput>;
  sortOptions?: InputMaybe<Array<SortNotificationInput>>;
};

export type NotificationSearchableFieldsEnum =
  | 'title';

export type NotificationSortableFieldsEnum =
  | 'action'
  | 'created_at'
  | 'status';

export type NotificationStatusEnum =
  | 'CREATED'
  | 'SEEN';

export type OperationStatus = {
  __typename?: 'OperationStatus';
  success: Scalars['Boolean']['output'];
};

export type OtpValidationInput = {
  otp: Scalars['String']['input'];
};

export type PageInfo = {
  __typename?: 'PageInfo';
  currentPage: Scalars['Int']['output'];
  isFirstPage: Scalars['Boolean']['output'];
  isLastPage: Scalars['Boolean']['output'];
  nextPage?: Maybe<Scalars['Int']['output']>;
  pageCount: Scalars['Int']['output'];
  previousPage?: Maybe<Scalars['Int']['output']>;
  totalCount: Scalars['Int']['output'];
};

export type PaginatedAcademyEventAttendance = {
  __typename?: 'PaginatedAcademyEventAttendance';
  data: Array<AcademyEventAttendance>;
  pageInfo: PageInfo;
};

export type PaginatedAcademyGroup = {
  __typename?: 'PaginatedAcademyGroup';
  data: Array<AcademyGroup>;
  pageInfo: PageInfo;
};

export type PaginatedAcademyGuardian = {
  __typename?: 'PaginatedAcademyGuardian';
  data: Array<AcademyGuardian>;
  pageInfo: PageInfo;
};

export type PaginatedAcademyInvoice = {
  __typename?: 'PaginatedAcademyInvoice';
  data: Array<AcademyInvoice>;
  pageInfo: PageInfo;
};

export type PaginatedAcademyOutfit = {
  __typename?: 'PaginatedAcademyOutfit';
  data: Array<AcademyOutfit>;
  pageInfo: PageInfo;
};

export type PaginatedAcademyOutfitVariant = {
  __typename?: 'PaginatedAcademyOutfitVariant';
  data: Array<AcademyOutfitVariant>;
  pageInfo: PageInfo;
};

export type PaginatedAcademyParticipant = {
  __typename?: 'PaginatedAcademyParticipant';
  data: Array<AcademyParticipant>;
  pageInfo: PageInfo;
};

export type PaginatedAppMaintenance = {
  __typename?: 'PaginatedAppMaintenance';
  data: Array<AppMaintenance>;
  pageInfo: PageInfo;
};

export type PaginatedClub = {
  __typename?: 'PaginatedClub';
  data: Array<Club>;
  pageInfo: PageInfo;
};

export type PaginatedClubParticipation = {
  __typename?: 'PaginatedClubParticipation';
  data: Array<ClubParticipation>;
  pageInfo: PageInfo;
};

export type PaginatedFile = {
  __typename?: 'PaginatedFile';
  data: Array<File>;
  pageInfo: PageInfo;
};

export type PaginatedLinkedAccount = {
  __typename?: 'PaginatedLinkedAccount';
  data: Array<LinkedAccount>;
  pageInfo: PageInfo;
};

export type PaginatedMatch = {
  __typename?: 'PaginatedMatch';
  data: Array<Match>;
  pageInfo: PageInfo;
};

export type PaginatedNotification = {
  __typename?: 'PaginatedNotification';
  data: Array<Notification>;
  pageInfo: PageInfo;
};

export type PaginatedStadium = {
  __typename?: 'PaginatedStadium';
  data: Array<Stadium>;
  pageInfo: PageInfo;
};

export type PaginatedStadiumBill = {
  __typename?: 'PaginatedStadiumBill';
  data: Array<StadiumBill>;
  pageInfo: PageInfo;
};

export type PaginatedStadiumEmployment = {
  __typename?: 'PaginatedStadiumEmployment';
  data: Array<StadiumEmployment>;
  pageInfo: PageInfo;
};

export type PaginatedStadiumEvent = {
  __typename?: 'PaginatedStadiumEvent';
  data: Array<StadiumEvent>;
  pageInfo: PageInfo;
};

export type PaginatedStadiumEventGroup = {
  __typename?: 'PaginatedStadiumEventGroup';
  data: Array<StadiumEventGroup>;
  pageInfo: PageInfo;
};

export type PaginatedStadiumPermission = {
  __typename?: 'PaginatedStadiumPermission';
  data: Array<StadiumPermission>;
  pageInfo: PageInfo;
};

export type PaginatedStadiumRole = {
  __typename?: 'PaginatedStadiumRole';
  data: Array<StadiumRole>;
  pageInfo: PageInfo;
};

export type PaginatedStadiumTransaction = {
  __typename?: 'PaginatedStadiumTransaction';
  data: Array<StadiumTransaction>;
  pageInfo: PageInfo;
};

export type PaginatedTurf = {
  __typename?: 'PaginatedTurf';
  data: Array<Turf>;
  pageInfo: PageInfo;
};

export type PaginatedUser = {
  __typename?: 'PaginatedUser';
  data: Array<User>;
  pageInfo: PageInfo;
};

export type PaginationInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
};

export type ParticipationInvitationDirectionEnum =
  | 'IN_GOING'
  | 'OUT_GOING';

export type ParticipationRoleEnum =
  | 'OWNER'
  | 'PARTICIPANT';

export type ParticipationStatusEnum =
  | 'ACCEPTED'
  | 'BLOCKED'
  | 'DELETED'
  | 'PENDING'
  | 'REJECTED';

export type PaymentGatewayEnum =
  | 'KONNECT';

export type PaymentMethodEnum =
  | 'CASH'
  | 'CHECK'
  | 'ONLINE';

export type PaymentStatusEnum =
  | 'IGNORED'
  | 'PAID'
  | 'PENDING';

export type PhoneNumber = {
  __typename?: 'PhoneNumber';
  created_at: Scalars['Date']['output'];
  is_validated: Scalars['Boolean']['output'];
  phone_number_id: Scalars['String']['output'];
  phone_number_value: Scalars['String']['output'];
  updated_at: Scalars['Date']['output'];
  user_id: Scalars['String']['output'];
};

export type PlayerSignUpInput = {
  confirm_password: Scalars['String']['input'];
  email: Scalars['String']['input'];
  first_name: Scalars['String']['input'];
  last_name: Scalars['String']['input'];
  password: Scalars['String']['input'];
  phone_number?: InputMaybe<Scalars['String']['input']>;
  profile_image?: InputMaybe<Scalars['Upload']['input']>;
  user_name: Scalars['String']['input'];
};

export type Query = {
  __typename?: 'Query';
  academyEventAttendance?: Maybe<AcademyEventAttendance>;
  academyEventAttendances: PaginatedAcademyEventAttendance;
  academyGroup?: Maybe<AcademyGroup>;
  academyGroups: PaginatedAcademyGroup;
  academyGuardian?: Maybe<AcademyGuardian>;
  academyGuardians: PaginatedAcademyGuardian;
  academyInvoice: AcademyInvoice;
  academyInvoices: PaginatedAcademyInvoice;
  academyOutfit?: Maybe<AcademyOutfit>;
  academyOutfitVariant?: Maybe<AcademyOutfitVariant>;
  academyOutfitVariants: PaginatedAcademyOutfitVariant;
  academyOutfits: PaginatedAcademyOutfit;
  academyParticipant?: Maybe<AcademyParticipant>;
  academyParticipants: PaginatedAcademyParticipant;
  appMaintenance?: Maybe<AppMaintenance>;
  appMaintenances: PaginatedAppMaintenance;
  availableStadium: Stadium;
  availableStadiums: PaginatedStadium;
  checkHealth: AppHealth;
  club?: Maybe<Club>;
  coaches: PaginatedStadiumEmployment;
  currentStadium?: Maybe<Stadium>;
  currentStadiumEvents: PaginatedStadiumEvent;
  currentStadiumMatchReservations: PaginatedStadiumEvent;
  currentStadiumStats: StadiumStats;
  files: PaginatedFile;
  findAllTurf: PaginatedTurf;
  getMyProfile: User;
  getUnseenNotificationsCount: Scalars['Float']['output'];
  linkedAccount?: Maybe<LinkedAccount>;
  linkedAccounts: PaginatedLinkedAccount;
  listClubInvitationRequests: PaginatedClubParticipation;
  listClubJoinRequests: PaginatedClubParticipation;
  mobileHome: MobileHome;
  myClubs: PaginatedClub;
  myClubsByCursor: CursorPaginatedClub;
  myMatchReservations: PaginatedStadiumEvent;
  myMatchReservationsByCursor: CursorPaginatedStadiumEvent;
  myMatches: PaginatedMatch;
  myStadium: Stadium;
  myStadiumEvent?: Maybe<StadiumEvent>;
  myStadiums: PaginatedStadium;
  nearbyStadiums: Array<Stadium>;
  notifications: PaginatedNotification;
  publishedClubs: PaginatedClub;
  publishedClubsByCursor: CursorPaginatedClub;
  publishedMatches: PaginatedMatch;
  stadium: Stadium;
  stadiumBill: StadiumBill;
  stadiumBills: PaginatedStadiumBill;
  stadiumEmployment?: Maybe<StadiumEmployment>;
  stadiumEmployments: PaginatedStadiumEmployment;
  stadiumEvent?: Maybe<StadiumEvent>;
  stadiumEventGroup?: Maybe<StadiumEventGroup>;
  stadiumEventGroups: PaginatedStadiumEventGroup;
  stadiumEventSessions: Array<EventSession>;
  stadiumEvents: PaginatedStadiumEvent;
  stadiumPermission?: Maybe<StadiumPermission>;
  stadiumPermissions: PaginatedStadiumPermission;
  stadiumRole?: Maybe<StadiumRole>;
  stadiumRoles: PaginatedStadiumRole;
  stadiumTransaction: StadiumTransaction;
  stadiums: PaginatedStadium;
  user: User;
  users: PaginatedUser;
  usersNotInClub: PaginatedUser;
};


export type QueryAcademyEventAttendanceArgs = {
  uniqueInput: UniqueInput;
};


export type QueryAcademyEventAttendancesArgs = {
  academyEventAttendanceFindOptionsInput?: InputMaybe<AcademyEventAttendanceFindOptionsInput>;
  paginationInput?: InputMaybe<PaginationInput>;
};


export type QueryAcademyGroupArgs = {
  uniqueInput: UniqueInput;
};


export type QueryAcademyGroupsArgs = {
  academyGroupFindOptionsInput?: InputMaybe<AcademyGroupFindOptionsInput>;
  paginationInput?: InputMaybe<PaginationInput>;
};


export type QueryAcademyGuardianArgs = {
  uniqueInput: UniqueInput;
};


export type QueryAcademyGuardiansArgs = {
  academyGuardianFindOptionsInput?: InputMaybe<AcademyGuardianFindOptionsInput>;
  paginationInput?: InputMaybe<PaginationInput>;
};


export type QueryAcademyInvoiceArgs = {
  uniqueInput: UniqueInput;
};


export type QueryAcademyInvoicesArgs = {
  academyInvoiceFindOptionsInput?: InputMaybe<AcademyInvoiceFindOptionsInput>;
  paginationInput?: InputMaybe<PaginationInput>;
};


export type QueryAcademyOutfitArgs = {
  uniqueInput: UniqueInput;
};


export type QueryAcademyOutfitVariantArgs = {
  uniqueInput: UniqueInput;
};


export type QueryAcademyOutfitVariantsArgs = {
  academyOutfitVariantFindOptionsInput?: InputMaybe<AcademyOutfitVariantFindOptionsInput>;
  paginationInput?: InputMaybe<PaginationInput>;
};


export type QueryAcademyOutfitsArgs = {
  academyOutfitFindOptionsInput?: InputMaybe<AcademyOutfitFindOptionsInput>;
  paginationInput?: InputMaybe<PaginationInput>;
};


export type QueryAcademyParticipantArgs = {
  uniqueInput: UniqueInput;
};


export type QueryAcademyParticipantsArgs = {
  academyParticipantFindOptionsInput?: InputMaybe<AcademyParticipantFindOptionsInput>;
  paginationInput?: InputMaybe<PaginationInput>;
};


export type QueryAppMaintenanceArgs = {
  uniqueInput: UniqueInput;
};


export type QueryAppMaintenancesArgs = {
  appMaintenanceFindOptionsInput?: InputMaybe<AppMaintenanceFindOptionsInput>;
  paginationInput?: InputMaybe<PaginationInput>;
};


export type QueryAvailableStadiumArgs = {
  uniqueInput: UniqueInput;
};


export type QueryAvailableStadiumsArgs = {
  paginationInput?: InputMaybe<PaginationInput>;
  stadiumFindOptionsInput?: InputMaybe<StadiumFindOptionsInput>;
};


export type QueryCheckHealthArgs = {
  checkHealthInput: CheckHealthInput;
};


export type QueryClubArgs = {
  paginationInput: UniqueInput;
};


export type QueryCoachesArgs = {
  paginationInput?: InputMaybe<PaginationInput>;
  stadiumEmploymentFindOptionsInput?: InputMaybe<StadiumEmploymentFindOptionsInput>;
};


export type QueryCurrentStadiumEventsArgs = {
  paginationInput?: InputMaybe<PaginationInput>;
  stadiumEventFindOptionsInput?: InputMaybe<StadiumEventFindOptionsInput>;
};


export type QueryCurrentStadiumMatchReservationsArgs = {
  paginationInput?: InputMaybe<PaginationInput>;
  stadiumEventFindOptionsInput?: InputMaybe<StadiumEventFindOptionsInput>;
};


export type QueryCurrentStadiumStatsArgs = {
  currentStadiumStatsInput: CurrentStadiumStatsInput;
};


export type QueryFilesArgs = {
  fileFindOptionsInput?: InputMaybe<FileFindOptionsInput>;
  paginationInput?: InputMaybe<PaginationInput>;
};


export type QueryFindAllTurfArgs = {
  paginationInput?: InputMaybe<PaginationInput>;
  turfFindOptionsInput?: InputMaybe<TurfFindOptionsInput>;
};


export type QueryLinkedAccountArgs = {
  uniqueInput: UniqueInput;
};


export type QueryLinkedAccountsArgs = {
  linkedAccountFindOptionsInput?: InputMaybe<LinkedAccountFindOptionsInput>;
  paginationInput?: InputMaybe<PaginationInput>;
};


export type QueryListClubInvitationRequestsArgs = {
  clubParticipationFindOptionsInput?: InputMaybe<ClubParticipationFindOptionsInput>;
  paginationInput?: InputMaybe<PaginationInput>;
};


export type QueryListClubJoinRequestsArgs = {
  clubParticipationFindOptionsInput?: InputMaybe<ClubParticipationFindOptionsInput>;
  paginationInput?: InputMaybe<PaginationInput>;
};


export type QueryMyClubsArgs = {
  clubFindOptionsInput?: InputMaybe<ClubFindOptionsInput>;
  paginationInput?: InputMaybe<PaginationInput>;
};


export type QueryMyClubsByCursorArgs = {
  clubFindOptionsInput?: InputMaybe<ClubFindOptionsInput>;
  cursorPaginationInput?: InputMaybe<ClubCursorPaginationInput>;
};


export type QueryMyMatchReservationsArgs = {
  paginationInput?: InputMaybe<PaginationInput>;
  stadiumEventFindOptionsInput?: InputMaybe<StadiumEventFindOptionsInput>;
};


export type QueryMyMatchReservationsByCursorArgs = {
  cursorPaginationInput?: InputMaybe<StadiumEventCursorPaginationInput>;
  stadiumEventFindOptionsInput?: InputMaybe<StadiumEventFindOptionsInput>;
};


export type QueryMyMatchesArgs = {
  clubFindOptionsInput?: InputMaybe<MatchFindOptionsInput>;
  paginationInput?: InputMaybe<PaginationInput>;
};


export type QueryMyStadiumArgs = {
  uniqueInput: UniqueInput;
};


export type QueryMyStadiumEventArgs = {
  uniqueInput: UniqueInput;
};


export type QueryMyStadiumsArgs = {
  paginationInput?: InputMaybe<PaginationInput>;
  stadiumFindOptionsInput?: InputMaybe<StadiumFindOptionsInput>;
};


export type QueryNearbyStadiumsArgs = {
  findStadiumByLocationInput: FindStadiumByLocationInput;
};


export type QueryNotificationsArgs = {
  notificationFindOptionsInput?: InputMaybe<NotificationFindOptionsInput>;
  paginationInput?: InputMaybe<PaginationInput>;
};


export type QueryPublishedClubsArgs = {
  paginationInput?: InputMaybe<PaginationInput>;
};


export type QueryPublishedClubsByCursorArgs = {
  cursorPaginationInput?: InputMaybe<ClubCursorPaginationInput>;
};


export type QueryPublishedMatchesArgs = {
  paginationInput?: InputMaybe<PaginationInput>;
};


export type QueryStadiumArgs = {
  uniqueInput: UniqueInput;
};


export type QueryStadiumBillArgs = {
  uniqueInput: UniqueInput;
};


export type QueryStadiumBillsArgs = {
  paginationInput?: InputMaybe<PaginationInput>;
  stadiumBillFindOptionsInput?: InputMaybe<StadiumBillFindOptionsInput>;
};


export type QueryStadiumEmploymentArgs = {
  uniqueInput: UniqueInput;
};


export type QueryStadiumEmploymentsArgs = {
  paginationInput?: InputMaybe<PaginationInput>;
  stadiumEmploymentFindOptionsInput?: InputMaybe<StadiumEmploymentFindOptionsInput>;
};


export type QueryStadiumEventArgs = {
  uniqueInput: UniqueInput;
};


export type QueryStadiumEventGroupArgs = {
  uniqueInput: UniqueInput;
};


export type QueryStadiumEventGroupsArgs = {
  paginationInput?: InputMaybe<PaginationInput>;
  stadiumEventGroupFindOptionsInput?: InputMaybe<StadiumEventGroupFindOptionsInput>;
};


export type QueryStadiumEventSessionsArgs = {
  filterSessionsInput: FilterSessionsInput;
};


export type QueryStadiumEventsArgs = {
  paginationInput?: InputMaybe<PaginationInput>;
  stadiumEventFindOptionsInput?: InputMaybe<StadiumEventFindOptionsInput>;
};


export type QueryStadiumPermissionArgs = {
  uniqueInput: UniqueInput;
};


export type QueryStadiumPermissionsArgs = {
  paginationInput?: InputMaybe<PaginationInput>;
  stadiumPermissionFindOptionsInput?: InputMaybe<StadiumPermissionFindOptionsInput>;
};


export type QueryStadiumRoleArgs = {
  uniqueInput: UniqueInput;
};


export type QueryStadiumRolesArgs = {
  paginationInput?: InputMaybe<PaginationInput>;
  stadiumRoleFindOptionsInput?: InputMaybe<StadiumRoleFindOptionsInput>;
};


export type QueryStadiumTransactionArgs = {
  uniqueInput: UniqueInput;
};


export type QueryStadiumsArgs = {
  paginationInput?: InputMaybe<PaginationInput>;
  stadiumFindOptionsInput?: InputMaybe<StadiumFindOptionsInput>;
};


export type QueryUserArgs = {
  uniqueInput: UniqueInput;
};


export type QueryUsersArgs = {
  paginationInput?: InputMaybe<PaginationInput>;
  userFindOptionsInput?: InputMaybe<UserFindOptionsInput>;
};


export type QueryUsersNotInClubArgs = {
  paginationInput?: InputMaybe<PaginationInput>;
  uniqueInput: UniqueInput;
  userFindOptionsInput?: InputMaybe<UserFindOptionsInput>;
};

export type RefreshTokenInput = {
  refresh_token: Scalars['String']['input'];
};

export type RegisterStadiumInput = {
  academy_insurance_price?: InputMaybe<Scalars['Float']['input']>;
  academy_monthly_price?: InputMaybe<Scalars['Float']['input']>;
  academy_registration_fee?: InputMaybe<Scalars['Float']['input']>;
  address: CreateStadiumAddressInput;
  closing_time?: InputMaybe<Scalars['Date']['input']>;
  cover_selection?: InputMaybe<CoverSelectionInput>;
  description?: InputMaybe<Scalars['String']['input']>;
  email?: InputMaybe<Scalars['String']['input']>;
  images?: InputMaybe<Array<Scalars['Upload']['input']>>;
  is_yearly_registration?: InputMaybe<Scalars['Boolean']['input']>;
  logo?: InputMaybe<Scalars['Upload']['input']>;
  max_allowed_absences?: InputMaybe<Scalars['Int']['input']>;
  name: Scalars['String']['input'];
  opening_time?: InputMaybe<Scalars['Date']['input']>;
  phone?: InputMaybe<Scalars['String']['input']>;
  session_duration_in_seconds?: InputMaybe<Scalars['Int']['input']>;
  show_short_sessions?: InputMaybe<Scalars['Boolean']['input']>;
  turf_details: CreateTurfWithStadiumInput;
  type?: InputMaybe<StadiumTypeEnum>;
};

export type RelationTypeEnum =
  | 'COMPANY'
  | 'FRIENDS'
  | 'NOT_SPECIFIED'
  | 'SCHOOL';

export type ResetPasswordInput = {
  confirm_password: Scalars['String']['input'];
  password: Scalars['String']['input'];
};

export type SearchAcademyEventAttendanceInput = {
  fields?: InputMaybe<Array<AcademyEventAttendanceSearchableFieldsEnum>>;
  value?: InputMaybe<Scalars['String']['input']>;
};

export type SearchAcademyGroupInput = {
  fields?: InputMaybe<Array<AcademyGroupSearchableFieldsEnum>>;
  value?: InputMaybe<Scalars['String']['input']>;
};

export type SearchAcademyGuardianInput = {
  fields?: InputMaybe<Array<AcademyGuardianSearchableFieldsEnum>>;
  value?: InputMaybe<Scalars['String']['input']>;
};

export type SearchAcademyInvoiceInput = {
  fields?: InputMaybe<Array<AcademyInvoiceSearchableFieldsEnum>>;
  value?: InputMaybe<Scalars['String']['input']>;
};

export type SearchAcademyOutfitInput = {
  fields?: InputMaybe<Array<AcademyOutfitSearchableFieldsEnum>>;
  value?: InputMaybe<Scalars['String']['input']>;
};

export type SearchAcademyOutfitVariantInput = {
  fields?: InputMaybe<Array<AcademyOutfitVariantSearchableFieldsEnum>>;
  value?: InputMaybe<Scalars['String']['input']>;
};

export type SearchAcademyParticipantInput = {
  fields?: InputMaybe<Array<AcademyParticipantSearchableFieldsEnum>>;
  value?: InputMaybe<Scalars['String']['input']>;
};

export type SearchAppMaintenanceInput = {
  fields?: InputMaybe<Array<AppMaintenanceSearchableFieldsEnum>>;
  value?: InputMaybe<Scalars['String']['input']>;
};

export type SearchClubInput = {
  fields?: InputMaybe<Array<ClubSearchableFieldsEnum>>;
  value?: InputMaybe<Scalars['String']['input']>;
};

export type SearchClubParticipationInput = {
  fields?: InputMaybe<Array<ClubParticipationSearchableFieldsEnum>>;
  value?: InputMaybe<Scalars['String']['input']>;
};

export type SearchFileInput = {
  fields?: InputMaybe<Array<FileSearchableFieldsEnum>>;
  value?: InputMaybe<Scalars['String']['input']>;
};

export type SearchLinkedAccountInput = {
  fields?: InputMaybe<Array<LinkedAccountSearchableFieldsEnum>>;
  value?: InputMaybe<Scalars['String']['input']>;
};

export type SearchMatchInput = {
  fields?: InputMaybe<Array<MatchSearchableFieldsEnum>>;
  value?: InputMaybe<Scalars['String']['input']>;
};

export type SearchNotificationInput = {
  fields?: InputMaybe<Array<NotificationSearchableFieldsEnum>>;
  value?: InputMaybe<Scalars['String']['input']>;
};

export type SearchStadiumBillInput = {
  fields?: InputMaybe<Array<StadiumBillSearchableFieldsEnum>>;
  value?: InputMaybe<Scalars['String']['input']>;
};

export type SearchStadiumEmploymentInput = {
  fields?: InputMaybe<Array<StadiumEmploymentSearchableFieldsEnum>>;
  value?: InputMaybe<Scalars['String']['input']>;
};

export type SearchStadiumEventGroupInput = {
  fields?: InputMaybe<Array<StadiumEventGroupSearchableFieldsEnum>>;
  value?: InputMaybe<Scalars['String']['input']>;
};

export type SearchStadiumEventInput = {
  fields?: InputMaybe<Array<StadiumEventSearchableFieldsEnum>>;
  value?: InputMaybe<Scalars['String']['input']>;
};

export type SearchStadiumInput = {
  fields?: InputMaybe<Array<StadiumSearchableFieldsEnum>>;
  value?: InputMaybe<Scalars['String']['input']>;
};

export type SearchStadiumPermissionInput = {
  fields?: InputMaybe<Array<StadiumPermissionSearchableFieldsEnum>>;
  value?: InputMaybe<Scalars['String']['input']>;
};

export type SearchStadiumRoleInput = {
  fields?: InputMaybe<Array<StadiumRoleSearchableFieldsEnum>>;
  value?: InputMaybe<Scalars['String']['input']>;
};

export type SearchStadiumTransactionInput = {
  fields?: InputMaybe<Array<StadiumTransactionSearchableFieldsEnum>>;
  value?: InputMaybe<Scalars['String']['input']>;
};

export type SearchTurfInput = {
  fields?: InputMaybe<Array<TurfSearchableFieldsEnum>>;
  value?: InputMaybe<Scalars['String']['input']>;
};

export type SearchUserInput = {
  fields?: InputMaybe<Array<UserSearchableFieldsEnum>>;
  value?: InputMaybe<Scalars['String']['input']>;
};

export type SellOutfitToParticipantInput = {
  academy_outfit_variant_id: Scalars['String']['input'];
  academy_participant_id: Scalars['String']['input'];
  is_delivered?: InputMaybe<Scalars['Boolean']['input']>;
  payment_status?: InputMaybe<PaymentStatusEnum>;
  to_pay_before?: InputMaybe<Scalars['Date']['input']>;
};

export type SignInEmailInput = {
  email: Scalars['String']['input'];
  password: Scalars['String']['input'];
};

export type SignInGoogleInput = {
  credential: Scalars['String']['input'];
};

export type SignInUserNameInput = {
  password: Scalars['String']['input'];
  user_name: Scalars['String']['input'];
};

export type SignedIn = {
  __typename?: 'SignedIn';
  email?: Maybe<Scalars['String']['output']>;
  next_step: AuthNextStepEnum;
  refresh_token?: Maybe<Scalars['String']['output']>;
  token?: Maybe<Scalars['String']['output']>;
};

export type SortAcademyEventAttendanceInput = {
  field: AcademyEventAttendanceSortableFieldsEnum;
  order: SortOrderEnum;
};

export type SortAcademyGroupInput = {
  field: AcademyGroupSortableFieldsEnum;
  order: SortOrderEnum;
};

export type SortAcademyGuardianInput = {
  field: AcademyGuardianSortableFieldsEnum;
  order: SortOrderEnum;
};

export type SortAcademyInvoiceInput = {
  field: AcademyInvoiceSortableFieldsEnum;
  order: SortOrderEnum;
};

export type SortAcademyOutfitInput = {
  field: AcademyOutfitSortableFieldsEnum;
  order: SortOrderEnum;
};

export type SortAcademyOutfitVariantInput = {
  field: AcademyOutfitVariantSortableFieldsEnum;
  order: SortOrderEnum;
};

export type SortAcademyParticipantInput = {
  field: AcademyParticipantSortableFieldsEnum;
  order: SortOrderEnum;
};

export type SortAppMaintenanceInput = {
  field: AppMaintenanceSortableFieldsEnum;
  order: SortOrderEnum;
};

export type SortClubInput = {
  field: ClubSortableFieldsEnum;
  order: SortOrderEnum;
};

export type SortClubParticipationInput = {
  field: ClubParticipationSortableFieldsEnum;
  order: SortOrderEnum;
};

export type SortFileInput = {
  field: FileSortableFieldsEnum;
  order: SortOrderEnum;
};

export type SortLinkedAccountInput = {
  field: LinkedAccountSortableFieldsEnum;
  order: SortOrderEnum;
};

export type SortMatchInput = {
  field: MatchSortableFieldsEnum;
  order: SortOrderEnum;
};

export type SortNotificationInput = {
  field: NotificationSortableFieldsEnum;
  order: SortOrderEnum;
};

export type SortOrderEnum =
  | 'asc'
  | 'desc';

export type SortStadiumBillInput = {
  field: StadiumBillSortableFieldsEnum;
  order: SortOrderEnum;
};

export type SortStadiumEmploymentInput = {
  field: StadiumEmploymentSortableFieldsEnum;
  order: SortOrderEnum;
};

export type SortStadiumEventGroupInput = {
  field: StadiumEventGroupSortableFieldsEnum;
  order: SortOrderEnum;
};

export type SortStadiumEventInput = {
  field: StadiumEventSortableFieldsEnum;
  order: SortOrderEnum;
};

export type SortStadiumInput = {
  field: StadiumSortableFieldsEnum;
  order: SortOrderEnum;
};

export type SortStadiumPermissionInput = {
  field: StadiumPermissionSortableFieldsEnum;
  order: SortOrderEnum;
};

export type SortStadiumRoleInput = {
  field: StadiumRoleSortableFieldsEnum;
  order: SortOrderEnum;
};

export type SortStadiumTransactionInput = {
  field: StadiumTransactionSortableFieldsEnum;
  order: SortOrderEnum;
};

export type SortTurfInput = {
  field: TurfSortableFieldsEnum;
  order: SortOrderEnum;
};

export type SortUserInput = {
  field: UserSortableFieldsEnum;
  order: SortOrderEnum;
};

export type SpecialPriceTypeEnum =
  | 'DISABLED'
  | 'FREE'
  | 'PERCENTAGE'
  | 'VALUE';

export type Stadium = {
  __typename?: 'Stadium';
  academy_insurance_price?: Maybe<Scalars['Float']['output']>;
  academy_monthly_price?: Maybe<Scalars['Float']['output']>;
  academy_registration_fee?: Maybe<Scalars['Float']['output']>;
  address?: Maybe<StadiumAddress>;
  closing_time?: Maybe<Scalars['Date']['output']>;
  cover?: Maybe<File>;
  created_at: Scalars['Date']['output'];
  description?: Maybe<Scalars['String']['output']>;
  email?: Maybe<Scalars['String']['output']>;
  has_academy_feature: Scalars['Boolean']['output'];
  has_employment_feature: Scalars['Boolean']['output'];
  has_online_payment: Scalars['Boolean']['output'];
  images: PaginatedFile;
  is_default: Scalars['Boolean']['output'];
  is_yearly_registration: Scalars['Boolean']['output'];
  logo?: Maybe<File>;
  max_allowed_absences: Scalars['Int']['output'];
  name: Scalars['String']['output'];
  opening_time?: Maybe<Scalars['Date']['output']>;
  phone?: Maybe<Scalars['String']['output']>;
  session_duration_in_seconds: Scalars['Int']['output'];
  show_short_sessions: Scalars['Boolean']['output'];
  stadium_id: Scalars['String']['output'];
  status: StadiumStatusEnum;
  turfs: PaginatedTurf;
  updated_at: Scalars['Date']['output'];
  user: User;
  user_id: Scalars['String']['output'];
};


export type StadiumImagesArgs = {
  fileFindOptionsInput?: InputMaybe<FileFindOptionsInput>;
  paginationInput?: InputMaybe<PaginationInput>;
};


export type StadiumTurfsArgs = {
  paginationInput?: InputMaybe<PaginationInput>;
  turfFindOptionsInput?: InputMaybe<TurfFindOptionsInput>;
};

export type StadiumAddress = {
  __typename?: 'StadiumAddress';
  address_id: Scalars['String']['output'];
  created_at: Scalars['Date']['output'];
  custom_value?: Maybe<Scalars['String']['output']>;
  latitude?: Maybe<Scalars['Float']['output']>;
  longitude?: Maybe<Scalars['Float']['output']>;
  post_code?: Maybe<Scalars['String']['output']>;
  stadium_id: Scalars['String']['output'];
  updated_at: Scalars['Date']['output'];
};

export type StadiumBill = {
  __typename?: 'StadiumBill';
  amount_to_pay: Scalars['Float']['output'];
  created_at: Scalars['Date']['output'];
  employee?: Maybe<StadiumEmployment>;
  month: Scalars['Int']['output'];
  paid_amount: Scalars['Float']['output'];
  payment_status: PaymentStatusEnum;
  stadium_bill_id: Scalars['String']['output'];
  stadium_employment_id?: Maybe<Scalars['String']['output']>;
  stadium_id: Scalars['String']['output'];
  to_pay_before?: Maybe<Scalars['Date']['output']>;
  transactions: PaginatedStadiumTransaction;
  type: StadiumBillTypeEnum;
  updated_at: Scalars['Date']['output'];
  year: Scalars['Int']['output'];
};


export type StadiumBillTransactionsArgs = {
  StadiumTransactionFindOptionsInput?: InputMaybe<StadiumTransactionFindOptionsInput>;
  paginationInput?: InputMaybe<PaginationInput>;
};

export type StadiumBillFilterableFieldsEnum =
  | 'stadium_bill_id'
  | 'stadium_employment_id'
  | 'status'
  | 'type';

export type StadiumBillFindOptionsInput = {
  filterOption?: InputMaybe<FilterStadiumBillInput>;
  filterOptions?: InputMaybe<Array<FilterStadiumBillInput>>;
  searchOption?: InputMaybe<SearchStadiumBillInput>;
  sortOption?: InputMaybe<SortStadiumBillInput>;
  sortOptions?: InputMaybe<Array<SortStadiumBillInput>>;
};

export type StadiumBillSearchableFieldsEnum =
  | 'stadium_bill_id';

export type StadiumBillSortableFieldsEnum =
  | 'amount_to_pay'
  | 'created_at'
  | 'employment_optional_last_name'
  | 'employment_optional_name'
  | 'month'
  | 'payment_status'
  | 'stadium_bill_id'
  | 'to_pay_before'
  | 'type'
  | 'year';

export type StadiumBillTypeEnum =
  | 'EMPLOYEE_BONUS_BILL'
  | 'EMPLOYEE_PAYMENT_BILL';

export type StadiumEmployment = {
  __typename?: 'StadiumEmployment';
  bills: PaginatedStadiumBill;
  created_at: Scalars['Date']['output'];
  employee?: Maybe<User>;
  is_active: Scalars['Boolean']['output'];
  optional_email?: Maybe<Scalars['String']['output']>;
  optional_identifier?: Maybe<Scalars['String']['output']>;
  optional_last_name?: Maybe<Scalars['String']['output']>;
  optional_name?: Maybe<Scalars['String']['output']>;
  optional_phone_number?: Maybe<Scalars['String']['output']>;
  salary?: Maybe<Scalars['Float']['output']>;
  stadium_employment_id: Scalars['String']['output'];
  stadium_id: Scalars['String']['output'];
  stadium_role?: Maybe<StadiumRole>;
  stadium_role_id?: Maybe<Scalars['String']['output']>;
  updated_at: Scalars['Date']['output'];
  user_id?: Maybe<Scalars['String']['output']>;
};


export type StadiumEmploymentBillsArgs = {
  StadiumBillFindOptionsInput?: InputMaybe<StadiumBillFindOptionsInput>;
  paginationInput?: InputMaybe<PaginationInput>;
};

export type StadiumEmploymentFilterableFieldsEnum =
  | 'optional_name';

export type StadiumEmploymentFindOptionsInput = {
  filterOption?: InputMaybe<FilterStadiumEmploymentInput>;
  filterOptions?: InputMaybe<Array<FilterStadiumEmploymentInput>>;
  searchOption?: InputMaybe<SearchStadiumEmploymentInput>;
  sortOption?: InputMaybe<SortStadiumEmploymentInput>;
  sortOptions?: InputMaybe<Array<SortStadiumEmploymentInput>>;
};

export type StadiumEmploymentSearchableFieldsEnum =
  | 'optional_name';

export type StadiumEmploymentSortableFieldsEnum =
  | 'created_at'
  | 'optional_email'
  | 'optional_identifier'
  | 'optional_last_name'
  | 'optional_name'
  | 'optional_phone_number'
  | 'salary';

export type StadiumEvent = {
  __typename?: 'StadiumEvent';
  academy_group?: Maybe<AcademyGroup>;
  academy_group_id?: Maybe<Scalars['String']['output']>;
  amount_to_pay: Scalars['Float']['output'];
  amount_to_pay_without_discount: Scalars['Float']['output'];
  approval_status: StadiumEventApprovalStatusEnum;
  attendance: PaginatedAcademyEventAttendance;
  client_optional_name?: Maybe<Scalars['String']['output']>;
  client_optional_phone?: Maybe<Scalars['String']['output']>;
  coach?: Maybe<StadiumEmployment>;
  coach_id?: Maybe<Scalars['String']['output']>;
  cocoach?: Maybe<StadiumEmployment>;
  cocoach_id?: Maybe<Scalars['String']['output']>;
  created_at: Scalars['Date']['output'];
  created_by_id?: Maybe<Scalars['String']['output']>;
  created_for?: Maybe<User>;
  created_for_id?: Maybe<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  end_date_time: Scalars['Date']['output'];
  extended_end_date_time: Scalars['Date']['output'];
  latest_online_payment_id?: Maybe<Scalars['String']['output']>;
  latest_payment_link?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  order_in_group?: Maybe<Scalars['String']['output']>;
  paid_amount: Scalars['Float']['output'];
  payment_status: PaymentStatusEnum;
  source: StadiumEventSourceEnum;
  stadium: Stadium;
  stadium_event_group?: Maybe<StadiumEventGroup>;
  stadium_event_group_id?: Maybe<Scalars['String']['output']>;
  stadium_event_id: Scalars['String']['output'];
  stadium_event_type: StadiumEventTypeEnum;
  stadium_id: Scalars['String']['output'];
  start_date_time: Scalars['Date']['output'];
  status: StadiumEventStatusEnum;
  transactions: PaginatedStadiumTransaction;
  turf?: Maybe<Turf>;
  turf_id: Scalars['String']['output'];
  updated_at: Scalars['Date']['output'];
};


export type StadiumEventAttendanceArgs = {
  AcademyEventAttendanceFindOptionsInput?: InputMaybe<AcademyEventAttendanceFindOptionsInput>;
  paginationInput?: InputMaybe<PaginationInput>;
};


export type StadiumEventTransactionsArgs = {
  StadiumTransactionFindOptionsInput?: InputMaybe<StadiumTransactionFindOptionsInput>;
  paginationInput?: InputMaybe<PaginationInput>;
};

export type StadiumEventApprovalStatusEnum =
  | 'ACCEPTED'
  | 'CANCELED'
  | 'EXPIRED'
  | 'PENDING';

export type StadiumEventCursorPaginationInput = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
};

export type StadiumEventFilterableFieldsEnum =
  | 'academy_group_id'
  | 'approval_status'
  | 'coach_id'
  | 'created_for_email'
  | 'created_for_first_name'
  | 'created_for_last_name'
  | 'created_for_user_name'
  | 'payment_status'
  | 'source'
  | 'stadium_event_type'
  | 'stadium_name'
  | 'status'
  | 'turf_id'
  | 'turf_name';

export type StadiumEventFindOptionsInput = {
  end_date_time?: InputMaybe<Scalars['Date']['input']>;
  filterOption?: InputMaybe<FilterStadiumEventInput>;
  filterOptions?: InputMaybe<Array<FilterStadiumEventInput>>;
  searchOption?: InputMaybe<SearchStadiumEventInput>;
  sortOption?: InputMaybe<SortStadiumEventInput>;
  sortOptions?: InputMaybe<Array<SortStadiumEventInput>>;
  start_date_time?: InputMaybe<Scalars['Date']['input']>;
};

export type StadiumEventGroup = {
  __typename?: 'StadiumEventGroup';
  academy_group?: Maybe<AcademyGroup>;
  academy_group_id?: Maybe<Scalars['String']['output']>;
  amount_to_pay: Scalars['Float']['output'];
  amount_to_pay_without_discount: Scalars['Float']['output'];
  client_optional_name?: Maybe<Scalars['String']['output']>;
  client_optional_phone?: Maybe<Scalars['String']['output']>;
  completed_events_count: Scalars['String']['output'];
  created_at: Scalars['Date']['output'];
  created_for?: Maybe<User>;
  created_for_id?: Maybe<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  estimated_events_count: Scalars['Int']['output'];
  paid_amount: Scalars['Float']['output'];
  payment_status: PaymentStatusEnum;
  stadium_event_group_id: Scalars['String']['output'];
  stadium_events: PaginatedStadiumEvent;
  status: StadiumEventGroupStatusEnum;
  title?: Maybe<Scalars['String']['output']>;
  transactions: PaginatedStadiumTransaction;
  type: StadiumEventGroupTypeEnum;
  updated_at: Scalars['Date']['output'];
};


export type StadiumEventGroupStadium_EventsArgs = {
  paginationInput?: InputMaybe<PaginationInput>;
  stadiumEventFindOptionsInput?: InputMaybe<StadiumEventFindOptionsInput>;
};


export type StadiumEventGroupTransactionsArgs = {
  StadiumTransactionFindOptionsInput?: InputMaybe<StadiumTransactionFindOptionsInput>;
  paginationInput?: InputMaybe<PaginationInput>;
};

export type StadiumEventGroupFilterableFieldsEnum =
  | 'payment_status'
  | 'title'
  | 'type';

export type StadiumEventGroupFindOptionsInput = {
  filterOption?: InputMaybe<FilterStadiumEventGroupInput>;
  filterOptions?: InputMaybe<Array<FilterStadiumEventGroupInput>>;
  searchOption?: InputMaybe<SearchStadiumEventGroupInput>;
  sortOption?: InputMaybe<SortStadiumEventGroupInput>;
  sortOptions?: InputMaybe<Array<SortStadiumEventGroupInput>>;
};

export type StadiumEventGroupSearchableFieldsEnum =
  | 'client_optional_name'
  | 'client_optional_phone'
  | 'description'
  | 'title'
  | 'user_email'
  | 'user_first_name'
  | 'user_last_name'
  | 'user_name';

export type StadiumEventGroupSortableFieldsEnum =
  | 'created_at'
  | 'payment_status'
  | 'title'
  | 'type';

export type StadiumEventGroupStatusEnum =
  | 'ACTIVE'
  | 'CANCELED';

export type StadiumEventGroupTypeEnum =
  | 'ACADEMY_GROUP'
  | 'MATCH_RESERVATIONS'
  | 'SUBSCRIPTION';

export type StadiumEventSearchableFieldsEnum =
  | 'client_optional_name'
  | 'client_optional_phone'
  | 'created_for_email'
  | 'created_for_first_name'
  | 'created_for_user_name'
  | 'created_forser_last_name'
  | 'description'
  | 'name'
  | 'stadium_event_id'
  | 'stadium_name'
  | 'turf_id'
  | 'turf_name';

export type StadiumEventSortableFieldsEnum =
  | 'approval_status'
  | 'created_at'
  | 'created_for_email'
  | 'created_for_first_name'
  | 'created_for_last_name'
  | 'created_for_user_name'
  | 'name'
  | 'payment_status'
  | 'source'
  | 'stadium_event_id'
  | 'stadium_event_type'
  | 'stadium_name'
  | 'start_date_time'
  | 'status'
  | 'turf_id'
  | 'turf_name';

export type StadiumEventSourceEnum =
  | 'DASHBOARD'
  | 'USER_APP';

export type StadiumEventStatusEnum =
  | 'ACTIVE'
  | 'ENDED'
  | 'INACTIVE';

export type StadiumEventTypeEnum =
  | 'ACADEMY_SESSION'
  | 'MAINTENANCE'
  | 'MATCH_RESERVATION'
  | 'OTHER'
  | 'SUBSCRIPTION_EVENT';

export type StadiumFilterableFieldsEnum =
  | 'email'
  | 'name'
  | 'phone'
  | 'status';

export type StadiumFindOptionsInput = {
  filterOption?: InputMaybe<FilterStadiumInput>;
  filterOptions?: InputMaybe<Array<FilterStadiumInput>>;
  searchOption?: InputMaybe<SearchStadiumInput>;
  sortOption?: InputMaybe<SortStadiumInput>;
  sortOptions?: InputMaybe<Array<SortStadiumInput>>;
};

export type StadiumPermission = {
  __typename?: 'StadiumPermission';
  created_at: Scalars['Date']['output'];
  description?: Maybe<Scalars['String']['output']>;
  name: Scalars['String']['output'];
  stadium_permission_code: StadiumPermissionCodeEnum;
  stadium_permission_id: Scalars['String']['output'];
  updated_at: Scalars['Date']['output'];
};

export type StadiumPermissionCodeEnum =
  | 'CREATE_ACADEMY_GROUP'
  | 'CREATE_ACADEMY_GUARDIAN'
  | 'CREATE_ACADEMY_INVOICES'
  | 'CREATE_ACADEMY_OUTFIT'
  | 'CREATE_ACADEMY_PARTICIPANT'
  | 'CREATE_EMPLOYEE'
  | 'CREATE_EVENT'
  | 'CREATE_STADIUM_ROLE'
  | 'DELETE_ACADEMY_GROUP'
  | 'DELETE_ACADEMY_GUARDIAN'
  | 'DELETE_ACADEMY_INVOICES'
  | 'DELETE_ACADEMY_OUTFIT'
  | 'DELETE_ACADEMY_PARTICIPANT'
  | 'DELETE_EMPLOYEE'
  | 'DELETE_EVENT'
  | 'DELETE_STADIUM_ROLE'
  | 'UPDATE_ACADEMY_ATTENDANCE'
  | 'UPDATE_ACADEMY_GROUP'
  | 'UPDATE_ACADEMY_GUARDIAN'
  | 'UPDATE_ACADEMY_INVOICES'
  | 'UPDATE_ACADEMY_OUTFIT'
  | 'UPDATE_ACADEMY_PARTICIPANT'
  | 'UPDATE_EMPLOYEE'
  | 'UPDATE_EVENT'
  | 'UPDATE_STADIUM'
  | 'UPDATE_STADIUM_ROLE'
  | 'VIEW_ACADEMY_ATTENDANCE'
  | 'VIEW_ACADEMY_GROUPS'
  | 'VIEW_ACADEMY_GUARDIANS'
  | 'VIEW_ACADEMY_INVOICES'
  | 'VIEW_ACADEMY_OUTFITS'
  | 'VIEW_ACADEMY_PARTICIPANTS'
  | 'VIEW_EMPLOYEES'
  | 'VIEW_EVENTS'
  | 'VIEW_STADIUM_ROLES';

export type StadiumPermissionFilterableFieldsEnum =
  | 'name';

export type StadiumPermissionFindOptionsInput = {
  filterOption?: InputMaybe<FilterStadiumPermissionInput>;
  filterOptions?: InputMaybe<Array<FilterStadiumPermissionInput>>;
  searchOption?: InputMaybe<SearchStadiumPermissionInput>;
  sortOption?: InputMaybe<SortStadiumPermissionInput>;
  sortOptions?: InputMaybe<Array<SortStadiumPermissionInput>>;
};

export type StadiumPermissionSearchableFieldsEnum =
  | 'name';

export type StadiumPermissionSortableFieldsEnum =
  | 'name';

export type StadiumRole = {
  __typename?: 'StadiumRole';
  created_at: Scalars['Date']['output'];
  description?: Maybe<Scalars['String']['output']>;
  is_coach: Scalars['Boolean']['output'];
  name: Scalars['String']['output'];
  permissions: PaginatedStadiumPermission;
  stadium_id?: Maybe<Scalars['String']['output']>;
  stadium_role_id: Scalars['String']['output'];
  updated_at: Scalars['Date']['output'];
};


export type StadiumRolePermissionsArgs = {
  paginationInput?: InputMaybe<PaginationInput>;
  stadiumPermissionFindOptionsInput?: InputMaybe<StadiumPermissionFindOptionsInput>;
};

export type StadiumRoleFilterableFieldsEnum =
  | 'name';

export type StadiumRoleFindOptionsInput = {
  filterOption?: InputMaybe<FilterStadiumRoleInput>;
  filterOptions?: InputMaybe<Array<FilterStadiumRoleInput>>;
  searchOption?: InputMaybe<SearchStadiumRoleInput>;
  sortOption?: InputMaybe<SortStadiumRoleInput>;
  sortOptions?: InputMaybe<Array<SortStadiumRoleInput>>;
};

export type StadiumRoleSearchableFieldsEnum =
  | 'name';

export type StadiumRoleSortableFieldsEnum =
  | 'name';

export type StadiumSearchableFieldsEnum =
  | 'email'
  | 'name'
  | 'phone';

export type StadiumSortableFieldsEnum =
  | 'email'
  | 'name'
  | 'phone'
  | 'stadium_id'
  | 'status';

export type StadiumStats = {
  __typename?: 'StadiumStats';
  absent_participants: Scalars['Int']['output'];
  grouped_net_income: Array<NetIncomeGroup>;
  paid_invoices: Scalars['Int']['output'];
  pending_events: Scalars['Int']['output'];
  present_participants: Scalars['Int']['output'];
  total_invoices: Scalars['Int']['output'];
};

export type StadiumStatusEnum =
  | 'ACTIVE'
  | 'BLOCKED'
  | 'IN_REVIEW'
  | 'PENDING'
  | 'REJECTED'
  | 'UPDATE_REQUESTED';

export type StadiumTransaction = {
  __typename?: 'StadiumTransaction';
  academy_invoice_id?: Maybe<Scalars['String']['output']>;
  action: StadiumTransactionActionEnum;
  amount: Scalars['Float']['output'];
  created_at: Scalars['Date']['output'];
  credits_update: Scalars['Float']['output'];
  direction: TransactionDirectionEnum;
  failure_reason?: Maybe<Scalars['String']['output']>;
  failure_redirect_url?: Maybe<Scalars['String']['output']>;
  issued_at: Scalars['Date']['output'];
  online_paid_amount: Scalars['Float']['output'];
  online_payment_id?: Maybe<Scalars['String']['output']>;
  online_transaction_id?: Maybe<Scalars['String']['output']>;
  payment_gateway?: Maybe<PaymentGatewayEnum>;
  payment_link?: Maybe<Scalars['String']['output']>;
  payment_method: PaymentMethodEnum;
  stadium_bill_id?: Maybe<Scalars['String']['output']>;
  stadium_event_group_id?: Maybe<Scalars['String']['output']>;
  stadium_event_id?: Maybe<Scalars['String']['output']>;
  stadium_id: Scalars['String']['output'];
  stadium_transaction_id: Scalars['String']['output'];
  status: TransactionStatusEnum;
  success_redirect_url?: Maybe<Scalars['String']['output']>;
  updated_at: Scalars['Date']['output'];
  user_id?: Maybe<Scalars['String']['output']>;
};

export type StadiumTransactionActionEnum =
  | 'ACADEMY_INSURANCE_INVOICE'
  | 'ACADEMY_OUTFIT_INVOICE'
  | 'ACADEMY_REGISTRATION_FEE_INVOICE'
  | 'ACADEMY_SUBSCRIPTION_INVOICE'
  | 'EMPLOYEE_BONUS_BILL'
  | 'EMPLOYEE_PAYMENT_BILL'
  | 'GROUP_RESERVATION_PAYMENT'
  | 'RESERVATION_PAYMENT'
  | 'SUBSCRIPTION_PAYMENT';

export type StadiumTransactionFilterableFieldsEnum =
  | 'action'
  | 'status';

export type StadiumTransactionFindOptionsInput = {
  filterOption?: InputMaybe<FilterStadiumTransactionInput>;
  filterOptions?: InputMaybe<Array<FilterStadiumTransactionInput>>;
  searchOption?: InputMaybe<SearchStadiumTransactionInput>;
  sortOption?: InputMaybe<SortStadiumTransactionInput>;
  sortOptions?: InputMaybe<Array<SortStadiumTransactionInput>>;
};

export type StadiumTransactionSearchableFieldsEnum =
  | 'action'
  | 'status';

export type StadiumTransactionSortableFieldsEnum =
  | 'action'
  | 'status';

export type StadiumTypeEnum =
  | 'ACADEMY_ONLY'
  | 'STADIUM';

export type StatsUnitEnum =
  | 'DAY'
  | 'HOUR'
  | 'MONTH'
  | 'YEAR';

export type SwitchStadiumInput = {
  refresh_token: Scalars['String']['input'];
  stadium_id: Scalars['String']['input'];
};

export type TransactionDirectionEnum =
  | 'INCOME'
  | 'OUTCOME';

export type TransactionStatusEnum =
  | 'CANCELED'
  | 'FAILED'
  | 'PENDING'
  | 'SUCCEDED';

export type Turf = {
  __typename?: 'Turf';
  created_at: Scalars['Date']['output'];
  description?: Maybe<Scalars['String']['output']>;
  length?: Maybe<Scalars['Float']['output']>;
  name: Scalars['String']['output'];
  players_capacity?: Maybe<Scalars['Int']['output']>;
  price: Scalars['Float']['output'];
  stadium: Stadium;
  stadium_id: Scalars['String']['output'];
  status: TurfStatusEnum;
  turf_id: Scalars['String']['output'];
  type: TurfTypeEnum;
  updated_at: Scalars['Date']['output'];
  width?: Maybe<Scalars['Float']['output']>;
};

export type TurfFilterableFieldsEnum =
  | 'status';

export type TurfFindOptionsInput = {
  filterOption?: InputMaybe<FilterTurfInput>;
  filterOptions?: InputMaybe<Array<FilterTurfInput>>;
  searchOption?: InputMaybe<SearchTurfInput>;
  sortOption?: InputMaybe<SortTurfInput>;
  sortOptions?: InputMaybe<Array<SortTurfInput>>;
};

export type TurfSearchableFieldsEnum =
  | 'description'
  | 'name';

export type TurfSortableFieldsEnum =
  | 'created_at'
  | 'status';

export type TurfStatusEnum =
  | 'ACTIVE'
  | 'DRAFT';

export type TurfTypeEnum =
  | 'BASKET'
  | 'PADEL'
  | 'SOCCER'
  | 'TENNIS'
  | 'VOLLEY';

export type UniqueInput = {
  id: Scalars['String']['input'];
};

export type UpdateAcademyEventAttendanceInput = {
  academy_event_attendance_id: Scalars['String']['input'];
  academy_participant_id?: InputMaybe<Scalars['String']['input']>;
  note?: InputMaybe<Scalars['String']['input']>;
  presence_status?: InputMaybe<AcademyPresenceStatus>;
  stadium_event_id?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateAcademyGroupInput = {
  academy_group_id: Scalars['String']['input'];
  color?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateAcademyGuardianInput = {
  academy_guardian_id: Scalars['String']['input'];
  email?: InputMaybe<Scalars['String']['input']>;
  first_name?: InputMaybe<Scalars['String']['input']>;
  identifier?: InputMaybe<Scalars['String']['input']>;
  job?: InputMaybe<Scalars['String']['input']>;
  last_name?: InputMaybe<Scalars['String']['input']>;
  note?: InputMaybe<Scalars['String']['input']>;
  phone?: InputMaybe<Scalars['String']['input']>;
  second_phone?: InputMaybe<Scalars['String']['input']>;
  user_id?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateAcademyInvoiceInput = {
  academy_invoice_id: Scalars['String']['input'];
  academy_outfit_id?: InputMaybe<Scalars['String']['input']>;
  academy_outfit_variant_id?: InputMaybe<Scalars['String']['input']>;
  amount_to_pay?: InputMaybe<Scalars['Float']['input']>;
  is_delivered?: InputMaybe<Scalars['Boolean']['input']>;
  month?: InputMaybe<Scalars['Int']['input']>;
  payment_status?: InputMaybe<PaymentStatusEnum>;
  to_pay_before?: InputMaybe<Scalars['Date']['input']>;
  year?: InputMaybe<Scalars['Int']['input']>;
};

export type UpdateAcademyOutfitInput = {
  academy_outfit_id: Scalars['String']['input'];
  description?: InputMaybe<Scalars['String']['input']>;
  image?: InputMaybe<Scalars['Upload']['input']>;
  price?: InputMaybe<Scalars['Float']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateAcademyOutfitVariantInput = {
  academy_outfit_variant_id: Scalars['String']['input'];
  price?: InputMaybe<Scalars['Float']['input']>;
  size?: InputMaybe<Scalars['String']['input']>;
  stock?: InputMaybe<Scalars['Int']['input']>;
};

export type UpdateAcademyParticipantInput = {
  academy_group_id?: InputMaybe<Scalars['String']['input']>;
  academy_guardian_id?: InputMaybe<Scalars['String']['input']>;
  academy_participant_id: Scalars['String']['input'];
  birth_date?: InputMaybe<Scalars['Date']['input']>;
  gender?: InputMaybe<GenderEnum>;
  image?: InputMaybe<Scalars['Upload']['input']>;
  last_name?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  note?: InputMaybe<Scalars['String']['input']>;
  special_price?: InputMaybe<Scalars['Float']['input']>;
  special_price_type?: InputMaybe<SpecialPriceTypeEnum>;
  status?: InputMaybe<AcademyParticipantStatusEnum>;
};

export type UpdateClubInput = {
  abbreviation?: InputMaybe<Scalars['String']['input']>;
  accepted_ages?: InputMaybe<AcceptedAgesEnum>;
  accepted_genders?: InputMaybe<AcceptedGendersEnum>;
  club_id: Scalars['String']['input'];
  description?: InputMaybe<Scalars['String']['input']>;
  logo_image?: InputMaybe<Scalars['Upload']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  relation_type?: InputMaybe<RelationTypeEnum>;
  visibility?: InputMaybe<VisibilityEnum>;
};

export type UpdateClubJoinRequestInput = {
  club_id: Scalars['String']['input'];
  user_id: Scalars['String']['input'];
};

export type UpdateMatchInput = {
  accepted_ages?: InputMaybe<AcceptedAgesEnum>;
  accepted_genders?: InputMaybe<AcceptedGendersEnum>;
  club_A_id?: InputMaybe<Scalars['String']['input']>;
  club_B_id?: InputMaybe<Scalars['String']['input']>;
  end_date_time?: InputMaybe<Scalars['Date']['input']>;
  match_id: Scalars['String']['input'];
  name?: InputMaybe<Scalars['String']['input']>;
  stadium_event_id?: InputMaybe<Scalars['String']['input']>;
  start_date_time?: InputMaybe<Scalars['Date']['input']>;
  visibility?: InputMaybe<VisibilityEnum>;
};

export type UpdatePasswordInput = {
  confirm_password: Scalars['String']['input'];
  old_password: Scalars['String']['input'];
  password: Scalars['String']['input'];
};

export type UpdateProfileInput = {
  email?: InputMaybe<Scalars['String']['input']>;
  first_name?: InputMaybe<Scalars['String']['input']>;
  last_name?: InputMaybe<Scalars['String']['input']>;
  phone_number?: InputMaybe<Scalars['String']['input']>;
  profile_image?: InputMaybe<Scalars['Upload']['input']>;
  two_factor_auth?: InputMaybe<Scalars['Boolean']['input']>;
  user_name?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateStadiumBillInput = {
  amount_to_pay?: InputMaybe<Scalars['Float']['input']>;
  month?: InputMaybe<Scalars['Int']['input']>;
  payment_status?: InputMaybe<PaymentStatusEnum>;
  stadium_bill_id: Scalars['String']['input'];
  to_pay_before?: InputMaybe<Scalars['Date']['input']>;
  year?: InputMaybe<Scalars['Int']['input']>;
};

export type UpdateStadiumEmploymentInput = {
  bill_id?: InputMaybe<Scalars['String']['input']>;
  is_active?: InputMaybe<Scalars['Boolean']['input']>;
  optional_email?: InputMaybe<Scalars['String']['input']>;
  optional_identifier?: InputMaybe<Scalars['String']['input']>;
  optional_last_name?: InputMaybe<Scalars['String']['input']>;
  optional_name?: InputMaybe<Scalars['String']['input']>;
  optional_phone_number?: InputMaybe<Scalars['String']['input']>;
  salary?: InputMaybe<Scalars['Float']['input']>;
  stadium_employment_id: Scalars['String']['input'];
  stadium_role_id?: InputMaybe<Scalars['String']['input']>;
  user_id?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateStadiumEventGroupInput = {
  academy_group_id?: InputMaybe<Scalars['String']['input']>;
  client_optional_name?: InputMaybe<Scalars['String']['input']>;
  client_optional_phone?: InputMaybe<Scalars['String']['input']>;
  created_for_id?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  issued_at?: InputMaybe<Scalars['Date']['input']>;
  stadium_event_group_id: Scalars['String']['input'];
  title?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateStadiumEventInput = {
  client_optional_name?: InputMaybe<Scalars['String']['input']>;
  client_optional_phone?: InputMaybe<Scalars['String']['input']>;
  coach_id?: InputMaybe<Scalars['String']['input']>;
  cocoach_id?: InputMaybe<Scalars['String']['input']>;
  created_for_id?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  end_date_time?: InputMaybe<Scalars['Date']['input']>;
  issued_at?: InputMaybe<Scalars['Date']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  stadium_event_group_id?: InputMaybe<Scalars['String']['input']>;
  stadium_event_id: Scalars['String']['input'];
  start_date_time?: InputMaybe<Scalars['Date']['input']>;
  turf_id?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateStadiumEventStatusInput = {
  note?: InputMaybe<Scalars['String']['input']>;
  stadium_event_id: Scalars['String']['input'];
  status: StadiumEventApprovalStatusEnum;
};

export type UpdateStadiumInput = {
  academy_insurance_price?: InputMaybe<Scalars['Float']['input']>;
  academy_monthly_price?: InputMaybe<Scalars['Float']['input']>;
  academy_registration_fee?: InputMaybe<Scalars['Float']['input']>;
  address?: InputMaybe<CreateStadiumAddressInput>;
  closing_time?: InputMaybe<Scalars['Date']['input']>;
  cover_selection?: InputMaybe<CoverSelectionInput>;
  description?: InputMaybe<Scalars['String']['input']>;
  email?: InputMaybe<Scalars['String']['input']>;
  images?: InputMaybe<Array<Scalars['Upload']['input']>>;
  images_to_delete?: InputMaybe<Array<Scalars['String']['input']>>;
  is_yearly_registration?: InputMaybe<Scalars['Boolean']['input']>;
  logo?: InputMaybe<Scalars['Upload']['input']>;
  max_allowed_absences?: InputMaybe<Scalars['Int']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  opening_time?: InputMaybe<Scalars['Date']['input']>;
  phone?: InputMaybe<Scalars['String']['input']>;
  session_duration_in_seconds?: InputMaybe<Scalars['Int']['input']>;
  show_short_sessions?: InputMaybe<Scalars['Boolean']['input']>;
  stadium_id: Scalars['String']['input'];
  type?: InputMaybe<StadiumTypeEnum>;
};

export type UpdateStadiumRoleInput = {
  description?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  permissions_ids?: InputMaybe<Array<Scalars['String']['input']>>;
  stadium_role_id: Scalars['String']['input'];
};

export type UpdateStadiumStatusInput = {
  has_academy_feature?: InputMaybe<Scalars['Boolean']['input']>;
  has_employment_feature?: InputMaybe<Scalars['Boolean']['input']>;
  has_online_payment?: InputMaybe<Scalars['Boolean']['input']>;
  note?: InputMaybe<Scalars['String']['input']>;
  stadium_id: Scalars['String']['input'];
  status: StadiumStatusEnum;
};

export type UpdateStadiumTransactionInput = {
  issued_at?: InputMaybe<Scalars['Date']['input']>;
  paid_amount?: InputMaybe<Scalars['Float']['input']>;
  payment_method?: InputMaybe<PaymentMethodEnum>;
  stadium_transaction_id: Scalars['String']['input'];
};

export type UpdateTurfInput = {
  description?: InputMaybe<Scalars['String']['input']>;
  length?: InputMaybe<Scalars['Float']['input']>;
  name: Scalars['String']['input'];
  players_capacity?: InputMaybe<Scalars['Int']['input']>;
  price?: InputMaybe<Scalars['Float']['input']>;
  turf_id: Scalars['String']['input'];
  type?: InputMaybe<TurfTypeEnum>;
  width?: InputMaybe<Scalars['Float']['input']>;
};

export type User = {
  __typename?: 'User';
  created_at: Scalars['Date']['output'];
  currentStadium?: Maybe<Stadium>;
  current_stadium_permissions?: Maybe<PaginatedStadiumPermission>;
  current_stadium_role?: Maybe<StadiumRole>;
  default_stadium?: Maybe<Stadium>;
  email: Email;
  first_name: Scalars['String']['output'];
  force_reset_password: Scalars['Boolean']['output'];
  is_admin: Scalars['Boolean']['output'];
  is_new: Scalars['Boolean']['output'];
  last_name: Scalars['String']['output'];
  linked_accounts: PaginatedLinkedAccount;
  phoneNumber?: Maybe<PhoneNumber>;
  profile_image?: Maybe<File>;
  stadiums: PaginatedStadium;
  transactions: PaginatedStadiumTransaction;
  two_factor_auth: Scalars['Boolean']['output'];
  updated_at: Scalars['Date']['output'];
  user_id: Scalars['String']['output'];
  user_name: Scalars['String']['output'];
};


export type UserCurrent_Stadium_PermissionsArgs = {
  paginationInput?: InputMaybe<PaginationInput>;
  stadiumPermissionFindOptionsInput?: InputMaybe<StadiumPermissionFindOptionsInput>;
};


export type UserLinked_AccountsArgs = {
  linkedAccountFindOptionsInput?: InputMaybe<LinkedAccountFindOptionsInput>;
  paginationInput?: InputMaybe<PaginationInput>;
};


export type UserStadiumsArgs = {
  paginationInput?: InputMaybe<PaginationInput>;
  stadiumFindOptionsInput?: InputMaybe<StadiumFindOptionsInput>;
};


export type UserTransactionsArgs = {
  StadiumTransactionFindOptionsInput?: InputMaybe<StadiumTransactionFindOptionsInput>;
  paginationInput?: InputMaybe<PaginationInput>;
};

export type UserFilterableFieldsEnum =
  | 'email'
  | 'first_name'
  | 'last_name'
  | 'user_name';

export type UserFindOptionsInput = {
  filterOption?: InputMaybe<FilterUserInput>;
  filterOptions?: InputMaybe<Array<FilterUserInput>>;
  searchOption?: InputMaybe<SearchUserInput>;
  sortOption?: InputMaybe<SortUserInput>;
  sortOptions?: InputMaybe<Array<SortUserInput>>;
};

export type UserSearchableFieldsEnum =
  | 'email'
  | 'first_name'
  | 'last_name'
  | 'user_name';

export type UserSortableFieldsEnum =
  | 'created_at'
  | 'email'
  | 'first_name'
  | 'last_name'
  | 'user_id'
  | 'user_name';

export type VisibilityEnum =
  | 'PRIVATE'
  | 'PUBLIC';

export type UpdateAcademyEventAttendanceMutationVariables = Exact<{
  updateAcademyEventAttendanceInput: UpdateAcademyEventAttendanceInput;
}>;


export type UpdateAcademyEventAttendanceMutation = { __typename?: 'Mutation', updateAcademyEventAttendance: { __typename?: 'AcademyEventAttendance', academy_event_attendance_id: string } };

export type AcademyEventAttendancesQueryVariables = Exact<{
  paginationInput?: InputMaybe<PaginationInput>;
  academyEventAttendanceFindOptionsInput?: InputMaybe<AcademyEventAttendanceFindOptionsInput>;
}>;


export type AcademyEventAttendancesQuery = { __typename?: 'Query', academyEventAttendances: { __typename?: 'PaginatedAcademyEventAttendance', data: Array<{ __typename?: 'AcademyEventAttendance', updated_at: Date, stadium_id: string, stadium_event_id: string, presence_status: AcademyPresenceStatus, note?: string | null, created_at: Date, academy_participant_id: string, academy_event_attendance_id: string, stadium_event: { __typename?: 'StadiumEvent', name?: string | null, coach?: { __typename?: 'StadiumEmployment', optional_name?: string | null, optional_last_name?: string | null } | null }, academy_participant: { __typename?: 'AcademyParticipant', last_name?: string | null, name?: string | null, special_price?: number | null, status: AcademyParticipantStatusEnum, academy_group_id?: string | null, image?: { __typename?: 'File', url: string } | null, academy_group?: { __typename?: 'AcademyGroup', name?: string | null, academy_group_id: string, color?: string | null } | null } }>, pageInfo: { __typename?: 'PageInfo', pageCount: number, totalCount: number } } };

export type CreateAcademyEventAttendanceMutationVariables = Exact<{
  createAcademyEventAttendanceInput: CreateAcademyEventAttendanceInput;
}>;


export type CreateAcademyEventAttendanceMutation = { __typename?: 'Mutation', createAcademyEventAttendance: { __typename?: 'AcademyEventAttendance', created_at: Date } };

export type DeleteAcademyEventAttendanceMutationVariables = Exact<{
  uniqueInput: UniqueInput;
}>;


export type DeleteAcademyEventAttendanceMutation = { __typename?: 'Mutation', deleteAcademyEventAttendance: { __typename?: 'AcademyEventAttendance', created_at: Date } };

export type CreateAcademyGroupMutationVariables = Exact<{
  createAcademyGroupInput: CreateAcademyGroupInput;
}>;


export type CreateAcademyGroupMutation = { __typename?: 'Mutation', createAcademyGroup: { __typename?: 'AcademyGroup', name?: string | null } };

export type AcademyGroupsQueryVariables = Exact<{
  academyGroupFindOptionsInput?: InputMaybe<AcademyGroupFindOptionsInput>;
  paginationInput?: InputMaybe<PaginationInput>;
}>;


export type AcademyGroupsQuery = { __typename?: 'Query', academyGroups: { __typename?: 'PaginatedAcademyGroup', data: Array<{ __typename?: 'AcademyGroup', academy_group_id: string, created_at: Date, name?: string | null, description?: string | null, color?: string | null, involved_coaches: { __typename?: 'PaginatedStadiumEmployment', pageInfo: { __typename?: 'PageInfo', totalCount: number } }, participants: { __typename?: 'PaginatedAcademyParticipant', pageInfo: { __typename?: 'PageInfo', totalCount: number } } }>, pageInfo: { __typename?: 'PageInfo', pageCount: number, totalCount: number } } };

export type UpdateAcademyGroupMutationVariables = Exact<{
  updateAcademyGroupInput: UpdateAcademyGroupInput;
}>;


export type UpdateAcademyGroupMutation = { __typename?: 'Mutation', updateAcademyGroup: { __typename?: 'AcademyGroup', name?: string | null } };

export type DeleteAcademyGroupMutationVariables = Exact<{
  uniqueInput: UniqueInput;
}>;


export type DeleteAcademyGroupMutation = { __typename?: 'Mutation', deleteAcademyGroup: { __typename?: 'AcademyGroup', name?: string | null } };

export type AcademyGroupQueryVariables = Exact<{
  uniqueInput: UniqueInput;
  paginationInput?: InputMaybe<PaginationInput>;
  stadiumEventFindOptionsInput?: InputMaybe<StadiumEventFindOptionsInput>;
}>;


export type AcademyGroupQuery = { __typename?: 'Query', academyGroup?: { __typename?: 'AcademyGroup', name?: string | null, description?: string | null, color?: string | null, academy_group_id: string, stadium_events: { __typename?: 'PaginatedStadiumEvent', data: Array<{ __typename?: 'StadiumEvent', order_in_group?: string | null, status: StadiumEventStatusEnum, approval_status: StadiumEventApprovalStatusEnum, stadium_event_id: string, start_date_time: Date, end_date_time: Date, coach?: { __typename?: 'StadiumEmployment', optional_name?: string | null, employee?: { __typename?: 'User', first_name: string, last_name: string } | null } | null, turf?: { __typename?: 'Turf', name: string } | null }>, pageInfo: { __typename?: 'PageInfo', pageCount: number, totalCount: number } } } | null };

export type AcademyInvoicesQueryVariables = Exact<{
  paginationInput?: InputMaybe<PaginationInput>;
  academyInvoiceFindOptionsInput?: InputMaybe<AcademyInvoiceFindOptionsInput>;
}>;


export type AcademyInvoicesQuery = { __typename?: 'Query', academyInvoices: { __typename?: 'PaginatedAcademyInvoice', data: Array<{ __typename?: 'AcademyInvoice', academy_invoice_id: string, amount_to_pay: number, type: AcademyInvoiceTypeEnum, month: number, year: number, payment_status: PaymentStatusEnum, created_at: Date, academy_participant?: { __typename?: 'AcademyParticipant', name?: string | null, last_name?: string | null, academy_guardian?: { __typename?: 'AcademyGuardian', first_name?: string | null, last_name?: string | null, phone?: string | null } | null } | null }>, pageInfo: { __typename?: 'PageInfo', pageCount: number, totalCount: number } } };

export type AcademyInvoiceQueryVariables = Exact<{
  uniqueInput: UniqueInput;
  paginationInput?: InputMaybe<PaginationInput>;
  stadiumTransactionFindOptionsInput?: InputMaybe<StadiumTransactionFindOptionsInput>;
}>;


export type AcademyInvoiceQuery = { __typename?: 'Query', academyInvoice: { __typename?: 'AcademyInvoice', academy_invoice_id: string, amount_to_pay: number, paid_amount: number, type: AcademyInvoiceTypeEnum, year: number, month: number, transactions: { __typename?: 'PaginatedStadiumTransaction', data: Array<{ __typename?: 'StadiumTransaction', stadium_transaction_id: string, status: TransactionStatusEnum, amount: number, created_at: Date, payment_method: PaymentMethodEnum, issued_at: Date }>, pageInfo: { __typename?: 'PageInfo', pageCount: number, totalCount: number } }, academy_participant?: { __typename?: 'AcademyParticipant', name?: string | null, last_name?: string | null, academy_participant_id: string, academy_group?: { __typename?: 'AcademyGroup', color?: string | null, academy_group_id: string } | null } | null, academy_guardian?: { __typename?: 'AcademyGuardian', email?: string | null, first_name?: string | null, last_name?: string | null, academy_guardian_id: string } | null } };

export type GetParticipantsWithInvoicesQueryVariables = Exact<{
  paginationInput?: InputMaybe<PaginationInput>;
  academyInvoiceFindOptionsInput?: InputMaybe<AcademyInvoiceFindOptionsInput>;
  academyParticipantFindOptionsInput?: InputMaybe<AcademyParticipantFindOptionsInput>;
}>;


export type GetParticipantsWithInvoicesQuery = { __typename?: 'Query', academyParticipants: { __typename?: 'PaginatedAcademyParticipant', pageInfo: { __typename?: 'PageInfo', pageCount: number, totalCount: number }, data: Array<{ __typename?: 'AcademyParticipant', last_name?: string | null, name?: string | null, id: string, invoices: { __typename?: 'PaginatedAcademyInvoice', data: Array<{ __typename?: 'AcademyInvoice', month: number, payment_status: PaymentStatusEnum, paid_amount: number, amount_to_pay: number, type: AcademyInvoiceTypeEnum }> }, academy_guardian?: { __typename?: 'AcademyGuardian', last_name?: string | null, first_name?: string | null, phone?: string | null, second_phone?: string | null } | null }> } };

export type AddPaymentAcademyInvoiceMutationVariables = Exact<{
  addPaymentInput: AddPaymentInput;
}>;


export type AddPaymentAcademyInvoiceMutation = { __typename?: 'Mutation', addPaymentAcademyInvoice: { __typename?: 'AcademyInvoice', academy_invoice_id: string } };

export type DeleteStadiumTransactionMutationVariables = Exact<{
  uniqueInput: UniqueInput;
}>;


export type DeleteStadiumTransactionMutation = { __typename?: 'Mutation', deleteStadiumTransaction: { __typename?: 'StadiumTransaction', academy_invoice_id?: string | null } };

export type CreateAcademyInvoiceMutationVariables = Exact<{
  createAcademyInvoiceInput: CreateAcademyInvoiceInput;
}>;


export type CreateAcademyInvoiceMutation = { __typename?: 'Mutation', createAcademyInvoice: { __typename?: 'AcademyInvoice', created_at: Date } };

export type DeleteAcademyInvoiceMutationVariables = Exact<{
  uniqueInput: UniqueInput;
}>;


export type DeleteAcademyInvoiceMutation = { __typename?: 'Mutation', deleteAcademyInvoice: { __typename?: 'AcademyInvoice', created_at: Date } };

export type UpdateAcademyInvoiceMutationVariables = Exact<{
  updateAcademyInvoiceInput: UpdateAcademyInvoiceInput;
}>;


export type UpdateAcademyInvoiceMutation = { __typename?: 'Mutation', updateAcademyInvoice: { __typename?: 'AcademyInvoice', created_at: Date } };

export type AcademyOutfitsQueryVariables = Exact<{
  paginationInput?: InputMaybe<PaginationInput>;
  academyOutfitFindOptionsInput?: InputMaybe<AcademyOutfitFindOptionsInput>;
  academyOutfitVariantFindOptionsInput?: InputMaybe<AcademyOutfitVariantFindOptionsInput>;
  variantsPaginationInput?: InputMaybe<PaginationInput>;
}>;


export type AcademyOutfitsQuery = { __typename?: 'Query', academyOutfits: { __typename?: 'PaginatedAcademyOutfit', data: Array<{ __typename?: 'AcademyOutfit', created_at: Date, updated_at: Date, academy_outfit_id: string, title?: string | null, description?: string | null, price: number, stadium_id: string, available_stock: number, image?: { __typename?: 'File', file_id: string, url: string } | null, variants: { __typename?: 'PaginatedAcademyOutfitVariant', data: Array<{ __typename?: 'AcademyOutfitVariant', academy_outfit_variant_id: string, size: string, stock: number, available_stock: number }> } }>, pageInfo: { __typename?: 'PageInfo', isFirstPage: boolean, isLastPage: boolean, currentPage: number, previousPage?: number | null, nextPage?: number | null, pageCount: number, totalCount: number } } };

export type CreateAcademyOutfitMutationVariables = Exact<{
  createAcademyOutfitInput: CreateAcademyOutfitInput;
}>;


export type CreateAcademyOutfitMutation = { __typename?: 'Mutation', createAcademyOutfit: { __typename?: 'AcademyOutfit', academy_outfit_id: string } };

export type UpdateAcademyOutfitMutationVariables = Exact<{
  updateAcademyOutfitInput: UpdateAcademyOutfitInput;
}>;


export type UpdateAcademyOutfitMutation = { __typename?: 'Mutation', updateAcademyOutfit: { __typename?: 'AcademyOutfit', academy_outfit_id: string } };

export type DeleteAcademyOutfitMutationVariables = Exact<{
  uniqueInput: UniqueInput;
}>;


export type DeleteAcademyOutfitMutation = { __typename?: 'Mutation', deleteAcademyOutfit: { __typename?: 'AcademyOutfit', created_at: Date } };

export type CreateAcademyOutfitVariantMutationVariables = Exact<{
  createAcademyOutfitVariantInput: CreateAcademyOutfitVariantInput;
}>;


export type CreateAcademyOutfitVariantMutation = { __typename?: 'Mutation', createAcademyOutfitVariant: { __typename?: 'AcademyOutfitVariant', academy_outfit_variant_id: string } };

export type UpdateAcademyOutfitVariantMutationVariables = Exact<{
  updateAcademyOutfitVariantInput: UpdateAcademyOutfitVariantInput;
}>;


export type UpdateAcademyOutfitVariantMutation = { __typename?: 'Mutation', updateAcademyOutfitVariant: { __typename?: 'AcademyOutfitVariant', created_at: Date } };

export type DeleteAcademyOutfitVariantMutationVariables = Exact<{
  uniqueInput: UniqueInput;
}>;


export type DeleteAcademyOutfitVariantMutation = { __typename?: 'Mutation', deleteAcademyOutfitVariant: { __typename?: 'AcademyOutfitVariant', created_at: Date } };

export type SellOutfitToParticipantMutationVariables = Exact<{
  sellOutfitToParticipantInput: SellOutfitToParticipantInput;
}>;


export type SellOutfitToParticipantMutation = { __typename?: 'Mutation', sellOutfitToParticipant: { __typename?: 'AcademyInvoice', receipt_link?: string | null } };

export type CreateAcademyParticipantMutationVariables = Exact<{
  createAcademyParticipantInput: CreateAcademyParticipantInput;
}>;


export type CreateAcademyParticipantMutation = { __typename?: 'Mutation', createAcademyParticipant: { __typename?: 'AcademyParticipant', name?: string | null } };

export type GetParticipantsAttendanceQueryVariables = Exact<{
  academyEventAttendanceFindOptionsInput?: InputMaybe<AcademyEventAttendanceFindOptionsInput>;
  paginationInput?: InputMaybe<PaginationInput>;
  academyParticipantFindOptionsInput?: InputMaybe<AcademyParticipantFindOptionsInput>;
}>;


export type GetParticipantsAttendanceQuery = { __typename?: 'Query', academyParticipants: { __typename?: 'PaginatedAcademyParticipant', data: Array<{ __typename?: 'AcademyParticipant', last_name?: string | null, name?: string | null, academy_participant_id: string, academy_guardian?: { __typename?: 'AcademyGuardian', first_name?: string | null, phone?: string | null, identifier: string, last_name?: string | null } | null, attendance: { __typename?: 'PaginatedAcademyEventAttendance', data: Array<{ __typename?: 'AcademyEventAttendance', stadium_event_id: string, presence_status: AcademyPresenceStatus, note?: string | null }> } }>, pageInfo: { __typename?: 'PageInfo', pageCount: number, totalCount: number } } };

export type AcademyParticipantsQueryVariables = Exact<{
  paginationInput?: InputMaybe<PaginationInput>;
  academyParticipantFindOptionsInput?: InputMaybe<AcademyParticipantFindOptionsInput>;
}>;


export type AcademyParticipantsQuery = { __typename?: 'Query', academyParticipants: { __typename?: 'PaginatedAcademyParticipant', data: Array<{ __typename?: 'AcademyParticipant', name?: string | null, last_name?: string | null, special_price?: number | null, created_at: Date, status: AcademyParticipantStatusEnum, academy_participant_id: string, academy_guardian_id?: string | null, special_price_type: SpecialPriceTypeEnum, academy_group_id?: string | null, birth_date: Date, gender: GenderEnum, academy_guardian?: { __typename?: 'AcademyGuardian', first_name?: string | null, last_name?: string | null, phone?: string | null } | null, image?: { __typename?: 'File', original_name: string, url: string } | null }>, pageInfo: { __typename?: 'PageInfo', pageCount: number, totalCount: number } } };

export type DeleteAcademyParticipantMutationVariables = Exact<{
  uniqueInput: UniqueInput;
}>;


export type DeleteAcademyParticipantMutation = { __typename?: 'Mutation', deleteAcademyParticipant: { __typename?: 'AcademyParticipant', name?: string | null } };

export type UpdateAcademyParticipantMutationVariables = Exact<{
  updateAcademyParticipantInput: UpdateAcademyParticipantInput;
}>;


export type UpdateAcademyParticipantMutation = { __typename?: 'Mutation', updateAcademyParticipant: { __typename?: 'AcademyParticipant', name?: string | null } };

export type AcademyParticipantQueryVariables = Exact<{
  uniqueInput: UniqueInput;
  paginationInput?: InputMaybe<PaginationInput>;
  academyInvoiceFindOptionsInput?: InputMaybe<AcademyInvoiceFindOptionsInput>;
}>;


export type AcademyParticipantQuery = { __typename?: 'Query', academyParticipant?: { __typename?: 'AcademyParticipant', name?: string | null, last_name?: string | null, status: AcademyParticipantStatusEnum, special_price?: number | null, special_price_type: SpecialPriceTypeEnum, academy_group_id?: string | null, academy_guardian_id?: string | null, academy_guardian?: { __typename?: 'AcademyGuardian', first_name?: string | null, last_name?: string | null, academy_guardian_id: string } | null, image?: { __typename?: 'File', url: string } | null, invoices: { __typename?: 'PaginatedAcademyInvoice', data: Array<{ __typename?: 'AcademyInvoice', year: number, month: number, amount_to_pay: number, created_at: Date, is_delivered?: boolean | null, payment_status: PaymentStatusEnum, paid_amount: number, to_pay_before?: Date | null, academy_outfit_id?: string | null, academy_invoice_id: string, type: AcademyInvoiceTypeEnum, receipt_link?: string | null }>, pageInfo: { __typename?: 'PageInfo', pageCount: number, totalCount: number } } } | null };

export type DetailsAcademyParticipantQueryVariables = Exact<{
  uniqueInput: UniqueInput;
}>;


export type DetailsAcademyParticipantQuery = { __typename?: 'Query', academyParticipant?: { __typename?: 'AcademyParticipant', academy_group_id?: string | null, academy_guardian_id?: string | null, birth_date: Date, gender: GenderEnum, last_name?: string | null, name?: string | null, note?: string | null, special_price?: number | null, special_price_type: SpecialPriceTypeEnum, status: AcademyParticipantStatusEnum, image?: { __typename?: 'File', url: string } | null } | null };

export type ParticipantsNamesQueryVariables = Exact<{
  academyParticipantFindOptionsInput?: InputMaybe<AcademyParticipantFindOptionsInput>;
}>;


export type ParticipantsNamesQuery = { __typename?: 'Query', academyParticipants: { __typename?: 'PaginatedAcademyParticipant', data: Array<{ __typename?: 'AcademyParticipant', name?: string | null, last_name?: string | null, academy_participant_id: string }> } };

export type GetAbsentParticipantsQueryVariables = Exact<{
  paginationInput?: InputMaybe<PaginationInput>;
  academyParticipantFindOptionsInput?: InputMaybe<AcademyParticipantFindOptionsInput>;
  academyEventAttendanceFindOptionsInput?: InputMaybe<AcademyEventAttendanceFindOptionsInput>;
}>;


export type GetAbsentParticipantsQuery = { __typename?: 'Query', academyParticipants: { __typename?: 'PaginatedAcademyParticipant', data: Array<{ __typename?: 'AcademyParticipant', academy_participant_id: string, name?: string | null, last_name?: string | null, academy_guardian?: { __typename?: 'AcademyGuardian', first_name?: string | null, last_name?: string | null, phone?: string | null } | null, attendance: { __typename?: 'PaginatedAcademyEventAttendance', pageInfo: { __typename?: 'PageInfo', totalCount: number } } }>, pageInfo: { __typename?: 'PageInfo', pageCount: number, totalCount: number } } };

export type SignUpMutationVariables = Exact<{
  input: PlayerSignUpInput;
}>;


export type SignUpMutation = { __typename?: 'Mutation', playerSignUp: { __typename?: 'SignedIn', next_step: AuthNextStepEnum, token?: string | null, refresh_token?: string | null, email?: string | null } };

export type ValidateOtpMutationVariables = Exact<{
  input: OtpValidationInput;
}>;


export type ValidateOtpMutation = { __typename?: 'Mutation', validateOtp: { __typename?: 'SignedIn', next_step: AuthNextStepEnum, token?: string | null, refresh_token?: string | null, email?: string | null } };

export type SignInEmailMutationVariables = Exact<{
  input: SignInEmailInput;
}>;


export type SignInEmailMutation = { __typename?: 'Mutation', signInEmail: { __typename?: 'SignedIn', next_step: AuthNextStepEnum, token?: string | null, refresh_token?: string | null, email?: string | null } };

export type SignInUserNameMutationVariables = Exact<{
  input: SignInUserNameInput;
}>;


export type SignInUserNameMutation = { __typename?: 'Mutation', signInUserName: { __typename?: 'SignedIn', next_step: AuthNextStepEnum, token?: string | null, refresh_token?: string | null, email?: string | null } };

export type ReSendOtpMutationVariables = Exact<{ [key: string]: never; }>;


export type ReSendOtpMutation = { __typename?: 'Mutation', reSendOtp: { __typename?: 'SignedIn', next_step: AuthNextStepEnum, token?: string | null, refresh_token?: string | null, email?: string | null } };

export type ForgotPasswordByEmailMutationVariables = Exact<{
  input: ForgotPasswordByEmailInput;
}>;


export type ForgotPasswordByEmailMutation = { __typename?: 'Mutation', forgotPasswordByEmail: { __typename?: 'SignedIn', next_step: AuthNextStepEnum, token?: string | null, refresh_token?: string | null, email?: string | null } };

export type ForgotPasswordByUserNameMutationVariables = Exact<{
  input: ForgotPasswordByUserNameInput;
}>;


export type ForgotPasswordByUserNameMutation = { __typename?: 'Mutation', forgotPasswordByUserName: { __typename?: 'SignedIn', next_step: AuthNextStepEnum, token?: string | null, refresh_token?: string | null, email?: string | null } };

export type UpdatePasswordMutationVariables = Exact<{
  input: UpdatePasswordInput;
}>;


export type UpdatePasswordMutation = { __typename?: 'Mutation', updatePassword: { __typename?: 'SignedIn', next_step: AuthNextStepEnum, token?: string | null, refresh_token?: string | null, email?: string | null } };

export type ResendOtpMutationVariables = Exact<{ [key: string]: never; }>;


export type ResendOtpMutation = { __typename?: 'Mutation', reSendOtp: { __typename?: 'SignedIn', next_step: AuthNextStepEnum, token?: string | null, refresh_token?: string | null, email?: string | null } };

export type ResetPasswordMutationVariables = Exact<{
  input: ResetPasswordInput;
}>;


export type ResetPasswordMutation = { __typename?: 'Mutation', resetPassword: { __typename?: 'SignedIn', next_step: AuthNextStepEnum, token?: string | null, refresh_token?: string | null, email?: string | null } };

export type RefreshTokenMutationVariables = Exact<{
  input: RefreshTokenInput;
}>;


export type RefreshTokenMutation = { __typename?: 'Mutation', refreshToken: { __typename?: 'SignedIn', next_step: AuthNextStepEnum, token?: string | null, refresh_token?: string | null, email?: string | null } };

export type SignInGoogleMutationVariables = Exact<{
  signInGoogleInput: SignInGoogleInput;
}>;


export type SignInGoogleMutation = { __typename?: 'Mutation', signInGoogle: { __typename: 'SignedIn', email?: string | null, next_step: AuthNextStepEnum, refresh_token?: string | null, token?: string | null } };

export type GetBillQueryVariables = Exact<{
  uniqueInput: UniqueInput;
  transactionsPaginationInput?: InputMaybe<PaginationInput>;
}>;


export type GetBillQuery = { __typename?: 'Query', stadiumBill: { __typename?: 'StadiumBill', amount_to_pay: number, created_at: Date, month: number, paid_amount: number, stadium_bill_id: string, payment_status: PaymentStatusEnum, to_pay_before?: Date | null, employee?: { __typename?: 'StadiumEmployment', optional_name?: string | null, optional_last_name?: string | null, stadium_employment_id: string } | null, transactions: { __typename?: 'PaginatedStadiumTransaction', data: Array<{ __typename?: 'StadiumTransaction', amount: number, created_at: Date, payment_method: PaymentMethodEnum, stadium_transaction_id: string, status: TransactionStatusEnum, issued_at: Date }>, pageInfo: { __typename?: 'PageInfo', pageCount: number, totalCount: number } } } };

export type AddPaymentStadiumEmploymentMutationVariables = Exact<{
  addPaymentStadiumEmploymentInput: AddPaymentInput;
}>;


export type AddPaymentStadiumEmploymentMutation = { __typename?: 'Mutation', addPaymentStadiumEmployment: { __typename?: 'StadiumEmployment', stadium_id: string } };

export type GetBillsQueryVariables = Exact<{
  paginationInput?: InputMaybe<PaginationInput>;
  stadiumBillFindOptionsInput?: InputMaybe<StadiumBillFindOptionsInput>;
}>;


export type GetBillsQuery = { __typename?: 'Query', stadiumBills: { __typename?: 'PaginatedStadiumBill', data: Array<{ __typename?: 'StadiumBill', amount_to_pay: number, created_at: Date, month: number, paid_amount: number, stadium_bill_id: string, payment_status: PaymentStatusEnum, to_pay_before?: Date | null, type: StadiumBillTypeEnum, employee?: { __typename?: 'StadiumEmployment', optional_name?: string | null, optional_last_name?: string | null } | null }>, pageInfo: { __typename?: 'PageInfo', pageCount: number, totalCount: number } } };

export type GetBillsByEmployeeQueryVariables = Exact<{
  paginationInput?: InputMaybe<PaginationInput>;
  ID: Scalars['String']['input'];
}>;


export type GetBillsByEmployeeQuery = { __typename?: 'Query', stadiumBills: { __typename?: 'PaginatedStadiumBill', data: Array<{ __typename?: 'StadiumBill', amount_to_pay: number, created_at: Date, month: number, year: number, paid_amount: number, stadium_bill_id: string, payment_status: PaymentStatusEnum, to_pay_before?: Date | null, type: StadiumBillTypeEnum }>, pageInfo: { __typename?: 'PageInfo', pageCount: number, totalCount: number } }, stadiumEmployment?: { __typename?: 'StadiumEmployment', stadium_employment_id: string, optional_phone_number?: string | null, optional_name?: string | null, optional_last_name?: string | null, optional_identifier?: string | null, salary?: number | null, stadium_role?: { __typename?: 'StadiumRole', name: string } | null } | null };

export type CreateStadiumBillMutationVariables = Exact<{
  createStadiumBillInput: CreateStadiumBillInput;
}>;


export type CreateStadiumBillMutation = { __typename?: 'Mutation', createStadiumBill: { __typename?: 'StadiumBill', created_at: Date } };

export type UpdateStadiumBillMutationVariables = Exact<{
  updateStadiumBillInput: UpdateStadiumBillInput;
}>;


export type UpdateStadiumBillMutation = { __typename?: 'Mutation', updateStadiumBill: { __typename?: 'StadiumBill', created_at: Date } };

export type DeleteStadiumBillMutationVariables = Exact<{
  uniqueInput: UniqueInput;
}>;


export type DeleteStadiumBillMutation = { __typename?: 'Mutation', deleteStadiumBill: { __typename?: 'StadiumBill', created_at: Date } };

export type CoachesQueryVariables = Exact<{
  paginationInput?: InputMaybe<PaginationInput>;
  stadiumEmploymentFindOptionsInput?: InputMaybe<StadiumEmploymentFindOptionsInput>;
}>;


export type CoachesQuery = { __typename?: 'Query', coaches: { __typename?: 'PaginatedStadiumEmployment', data: Array<{ __typename?: 'StadiumEmployment', created_at: Date, stadium_role_id?: string | null, stadium_employment_id: string, optional_last_name?: string | null, optional_name?: string | null, optional_identifier?: string | null, user_id?: string | null, salary?: number | null, optional_email?: string | null, optional_phone_number?: string | null, employee?: { __typename?: 'User', first_name: string, last_name: string, email: { __typename?: 'Email', email_value: string } } | null, stadium_role?: { __typename?: 'StadiumRole', name: string } | null }>, pageInfo: { __typename?: 'PageInfo', pageCount: number, totalCount: number } } };

export type CreateCoachMutationVariables = Exact<{
  createStadiumEmploymentInput: CreateStadiumEmploymentInput;
}>;


export type CreateCoachMutation = { __typename?: 'Mutation', createCoach: { __typename?: 'StadiumEmployment', created_at: Date } };

export type UpdateCoachMutationVariables = Exact<{
  updateStadiumEmploymentInput: UpdateStadiumEmploymentInput;
}>;


export type UpdateCoachMutation = { __typename?: 'Mutation', updateCoach: { __typename?: 'StadiumEmployment', created_at: Date } };

export type CreateStadiumEmploymentMutationVariables = Exact<{
  createStadiumEmploymentInput: CreateStadiumEmploymentInput;
}>;


export type CreateStadiumEmploymentMutation = { __typename?: 'Mutation', createStadiumEmployment: { __typename?: 'StadiumEmployment', created_at: Date } };

export type GetEmployeeQueryVariables = Exact<{
  uniqueInput: UniqueInput;
}>;


export type GetEmployeeQuery = { __typename?: 'Query', stadiumEmployment?: { __typename?: 'StadiumEmployment', bills: { __typename?: 'PaginatedStadiumBill', pageInfo: { __typename?: 'PageInfo', pageCount: number, totalCount: number }, data: Array<{ __typename?: 'StadiumBill', month: number, paid_amount: number, payment_status: PaymentStatusEnum, to_pay_before?: Date | null, stadium_bill_id: string, amount_to_pay: number }> } } | null };

export type StadiumEmploymentsQueryVariables = Exact<{
  paginationInput?: InputMaybe<PaginationInput>;
  stadiumEmploymentFindOptionsInput?: InputMaybe<StadiumEmploymentFindOptionsInput>;
}>;


export type StadiumEmploymentsQuery = { __typename?: 'Query', stadiumEmployments: { __typename?: 'PaginatedStadiumEmployment', data: Array<{ __typename?: 'StadiumEmployment', created_at: Date, stadium_role_id?: string | null, stadium_employment_id: string, optional_last_name?: string | null, optional_name?: string | null, optional_identifier?: string | null, user_id?: string | null, salary?: number | null, optional_email?: string | null, optional_phone_number?: string | null, employee?: { __typename?: 'User', email: { __typename?: 'Email', email_value: string } } | null, stadium_role?: { __typename?: 'StadiumRole', name: string } | null }>, pageInfo: { __typename?: 'PageInfo', pageCount: number, totalCount: number } } };

export type DeleteStadiumEmploymentMutationVariables = Exact<{
  uniqueInput: UniqueInput;
}>;


export type DeleteStadiumEmploymentMutation = { __typename?: 'Mutation', deleteStadiumEmployment: { __typename?: 'StadiumEmployment', user_id?: string | null } };

export type UpdateStadiumEmploymentMutationVariables = Exact<{
  updateStadiumEmploymentInput: UpdateStadiumEmploymentInput;
}>;


export type UpdateStadiumEmploymentMutation = { __typename?: 'Mutation', updateStadiumEmployment: { __typename?: 'StadiumEmployment', updated_at: Date } };

export type StadiumEmploymentQueryVariables = Exact<{
  uniqueInput: UniqueInput;
}>;


export type StadiumEmploymentQuery = { __typename?: 'Query', stadiumEmployment?: { __typename?: 'StadiumEmployment', employee?: { __typename?: 'User', first_name: string, last_name: string, is_admin: boolean, email: { __typename?: 'Email', email_value: string }, phoneNumber?: { __typename?: 'PhoneNumber', phone_number_value: string } | null } | null, stadium_role?: { __typename?: 'StadiumRole', stadium_role_id: string } | null } | null };

export type GetMyMatchReservationQueryVariables = Exact<{
  paginationInput?: InputMaybe<PaginationInput>;
  stadiumEventFindOptionsInput?: InputMaybe<StadiumEventFindOptionsInput>;
}>;


export type GetMyMatchReservationQuery = { __typename?: 'Query', currentStadiumMatchReservations: { __typename?: 'PaginatedStadiumEvent', data: Array<{ __typename?: 'StadiumEvent', stadium_event_id: string, stadium_event_type: StadiumEventTypeEnum, name?: string | null, status: StadiumEventStatusEnum, approval_status: StadiumEventApprovalStatusEnum, start_date_time: Date, end_date_time: Date, created_for?: { __typename?: 'User', first_name: string, last_name: string, email: { __typename?: 'Email', email_value: string }, profile_image?: { __typename?: 'File', url: string } | null } | null }>, pageInfo: { __typename?: 'PageInfo', pageCount: number, totalCount: number } } };

export type GetCurrentStadiumEventsQueryVariables = Exact<{
  stadiumEventFindOptionsInput?: InputMaybe<StadiumEventFindOptionsInput>;
}>;


export type GetCurrentStadiumEventsQuery = { __typename?: 'Query', currentStadiumEvents: { __typename?: 'PaginatedStadiumEvent', data: Array<{ __typename?: 'StadiumEvent', name?: string | null, extended_end_date_time: Date, start_date_time: Date, approval_status: StadiumEventApprovalStatusEnum, stadium_event_id: string, description?: string | null, amount_to_pay: number, paid_amount: number, coach?: { __typename?: 'StadiumEmployment', optional_last_name?: string | null, optional_name?: string | null } | null, academy_group?: { __typename?: 'AcademyGroup', name?: string | null } | null, created_for?: { __typename?: 'User', user_name: string, email: { __typename?: 'Email', email_value: string } } | null }> } };

export type CreateStadiumEventMutationVariables = Exact<{
  input: CreateStadiumEventInput;
}>;


export type CreateStadiumEventMutation = { __typename?: 'Mutation', createStadiumEvent: { __typename?: 'StadiumEvent', created_at: Date } };

export type CreateStadiumEventWithGroupMutationVariables = Exact<{
  input: CreateStadiumEventWithGroupInput;
}>;


export type CreateStadiumEventWithGroupMutation = { __typename?: 'Mutation', createStadiumEventWithGroup: { __typename?: 'StadiumEventGroup', paid_amount: number } };

export type GetStadiumEventGroupsQueryVariables = Exact<{
  stadiumEventGroupFindOptionsInput?: InputMaybe<StadiumEventGroupFindOptionsInput>;
  paginationInput?: InputMaybe<PaginationInput>;
}>;


export type GetStadiumEventGroupsQuery = { __typename?: 'Query', stadiumEventGroups: { __typename?: 'PaginatedStadiumEventGroup', data: Array<{ __typename?: 'StadiumEventGroup', title?: string | null, paid_amount: number, amount_to_pay: number, amount_to_pay_without_discount: number, created_at: Date, stadium_event_group_id: string, completed_events_count: string, type: StadiumEventGroupTypeEnum, status: StadiumEventGroupStatusEnum }>, pageInfo: { __typename?: 'PageInfo', pageCount: number, totalCount: number } } };

export type AddPaymentEventGroupMutationVariables = Exact<{
  addPaymentStadiumEventGroupInput: AddPaymentInput;
}>;


export type AddPaymentEventGroupMutation = { __typename?: 'Mutation', addManualPaymentToEventGroup: { __typename?: 'StadiumEventGroup', stadium_event_group_id: string } };

export type GetStadiumEventGroupQueryVariables = Exact<{
  uniqueInput: UniqueInput;
  paginationInput?: InputMaybe<PaginationInput>;
  transactionsPaginationInput2?: InputMaybe<PaginationInput>;
}>;


export type GetStadiumEventGroupQuery = { __typename?: 'Query', stadiumEventGroup?: { __typename?: 'StadiumEventGroup', title?: string | null, amount_to_pay: number, completed_events_count: string, status: StadiumEventGroupStatusEnum, amount_to_pay_without_discount: number, client_optional_name?: string | null, paid_amount: number, created_at: Date, client_optional_phone?: string | null, stadium_events: { __typename?: 'PaginatedStadiumEvent', data: Array<{ __typename?: 'StadiumEvent', name?: string | null, order_in_group?: string | null, end_date_time: Date, start_date_time: Date, stadium_event_id: string, status: StadiumEventStatusEnum, approval_status: StadiumEventApprovalStatusEnum, turf?: { __typename?: 'Turf', name: string } | null }>, pageInfo: { __typename?: 'PageInfo', pageCount: number, totalCount: number } }, transactions: { __typename?: 'PaginatedStadiumTransaction', data: Array<{ __typename?: 'StadiumTransaction', amount: number, created_at: Date, payment_method: PaymentMethodEnum, stadium_transaction_id: string, status: TransactionStatusEnum, issued_at: Date }>, pageInfo: { __typename?: 'PageInfo', pageCount: number, totalCount: number } } } | null };

export type GetMyEventsQueryVariables = Exact<{
  paginationInput?: InputMaybe<PaginationInput>;
  stadiumEventFindOptionsInput?: InputMaybe<StadiumEventFindOptionsInput>;
}>;


export type GetMyEventsQuery = { __typename?: 'Query', currentStadiumEvents: { __typename?: 'PaginatedStadiumEvent', data: Array<{ __typename?: 'StadiumEvent', updated_at: Date, amount_to_pay: number, approval_status: StadiumEventApprovalStatusEnum, client_optional_name?: string | null, client_optional_phone?: string | null, created_at: Date, end_date_time: Date, start_date_time: Date, stadium_event_id: string, name?: string | null, stadium_event_type: StadiumEventTypeEnum, paid_amount: number, status: StadiumEventStatusEnum, created_for?: { __typename?: 'User', first_name: string, last_name: string } | null, stadium_event_group?: { __typename?: 'StadiumEventGroup', client_optional_name?: string | null, client_optional_phone?: string | null } | null }>, pageInfo: { __typename?: 'PageInfo', pageCount: number, totalCount: number } } };

export type MyStadiumEventQueryVariables = Exact<{
  uniqueInput: UniqueInput;
  paginationInput?: InputMaybe<PaginationInput>;
  academyEventAttendanceFindOptionsInput?: InputMaybe<AcademyEventAttendanceFindOptionsInput>;
}>;


export type MyStadiumEventQuery = { __typename?: 'Query', myStadiumEvent?: { __typename?: 'StadiumEvent', created_at: Date, created_by_id?: string | null, stadium_event_id: string, stadium_id: string, stadium_event_type: StadiumEventTypeEnum, name?: string | null, client_optional_name?: string | null, client_optional_phone?: string | null, description?: string | null, status: StadiumEventStatusEnum, approval_status: StadiumEventApprovalStatusEnum, start_date_time: Date, end_date_time: Date, extended_end_date_time: Date, amount_to_pay: number, amount_to_pay_without_discount: number, paid_amount: number, transactions: { __typename?: 'PaginatedStadiumTransaction', data: Array<{ __typename?: 'StadiumTransaction', payment_method: PaymentMethodEnum, amount: number, created_at: Date, status: TransactionStatusEnum, stadium_transaction_id: string, issued_at: Date }>, pageInfo: { __typename?: 'PageInfo', pageCount: number, totalCount: number } }, coach?: { __typename?: 'StadiumEmployment', optional_name?: string | null, employee?: { __typename?: 'User', first_name: string, last_name: string } | null } | null, attendance: { __typename?: 'PaginatedAcademyEventAttendance', data: Array<{ __typename?: 'AcademyEventAttendance', presence_status: AcademyPresenceStatus, note?: string | null, academy_event_attendance_id: string, academy_participant: { __typename?: 'AcademyParticipant', name?: string | null, last_name?: string | null, status: AcademyParticipantStatusEnum, academy_participant_id: string, image?: { __typename?: 'File', url: string } | null } }>, pageInfo: { __typename?: 'PageInfo', pageCount: number, totalCount: number } }, turf?: { __typename?: 'Turf', turf_id: string } | null } | null };

export type UpdateStadiumEventStatusMutationVariables = Exact<{
  updateStadiumEventStatusInput: UpdateStadiumEventStatusInput;
}>;


export type UpdateStadiumEventStatusMutation = { __typename?: 'Mutation', updateStadiumEventStatus: { __typename?: 'StadiumEvent', created_at: Date } };

export type UpdateStadiumEventMutationVariables = Exact<{
  updateStadiumEventInput: UpdateStadiumEventInput;
}>;


export type UpdateStadiumEventMutation = { __typename?: 'Mutation', updateStadiumEvent: { __typename?: 'StadiumEvent', created_at: Date } };

export type CancelStadiumEventGroupMutationVariables = Exact<{
  uniqueInput: UniqueInput;
}>;


export type CancelStadiumEventGroupMutation = { __typename?: 'Mutation', cancelStadiumEventGroup: { __typename?: 'StadiumEventGroup', updated_at: Date } };

export type DeleteStadiumEventGroupMutationVariables = Exact<{
  uniqueInput: UniqueInput;
}>;


export type DeleteStadiumEventGroupMutation = { __typename?: 'Mutation', deleteStadiumEventGroup: { __typename?: 'StadiumEventGroup', created_at: Date } };

export type DeleteStadiumEventMutationVariables = Exact<{
  uniqueInput: UniqueInput;
}>;


export type DeleteStadiumEventMutation = { __typename?: 'Mutation', deleteStadiumEvent: { __typename?: 'StadiumEvent', created_at: Date } };

export type AddTokenMutationVariables = Exact<{
  addTokenInput: AddTokenInput;
}>;


export type AddTokenMutation = { __typename?: 'Mutation', addToken: { __typename?: 'Device', device_id: string, device_token: string } };

export type CreateAcademyGuardianMutationVariables = Exact<{
  createAcademyGuardianInput: CreateAcademyGuardianInput;
}>;


export type CreateAcademyGuardianMutation = { __typename?: 'Mutation', createAcademyGuardian: { __typename?: 'AcademyGuardian', first_name?: string | null, last_name?: string | null, academy_guardian_id: string } };

export type AcademyGuardiansQueryVariables = Exact<{
  academyGuardianFindOptionsInput?: InputMaybe<AcademyGuardianFindOptionsInput>;
  paginationInput?: InputMaybe<PaginationInput>;
}>;


export type AcademyGuardiansQuery = { __typename?: 'Query', academyGuardians: { __typename?: 'PaginatedAcademyGuardian', data: Array<{ __typename?: 'AcademyGuardian', academy_guardian_id: string, created_at: Date, first_name?: string | null, last_name?: string | null, phone?: string | null, second_phone?: string | null, email?: string | null, job?: string | null, note?: string | null, identifier: string }>, pageInfo: { __typename?: 'PageInfo', pageCount: number, totalCount: number } } };

export type UpdateAcademyGuardianMutationVariables = Exact<{
  updateAcademyGuardianInput: UpdateAcademyGuardianInput;
}>;


export type UpdateAcademyGuardianMutation = { __typename?: 'Mutation', updateAcademyGuardian: { __typename?: 'AcademyGuardian', first_name?: string | null, last_name?: string | null } };

export type DeleteAcademyGuardianMutationVariables = Exact<{
  uniqueInput: UniqueInput;
}>;


export type DeleteAcademyGuardianMutation = { __typename?: 'Mutation', deleteAcademyGuardian: { __typename?: 'AcademyGuardian', first_name?: string | null, last_name?: string | null } };

export type AcademyGuardianQueryVariables = Exact<{
  uniqueInput: UniqueInput;
  paginationInput?: InputMaybe<PaginationInput>;
}>;


export type AcademyGuardianQuery = { __typename?: 'Query', academyGuardian?: { __typename?: 'AcademyGuardian', email?: string | null, first_name?: string | null, last_name?: string | null, identifier: string, job?: string | null, phone?: string | null, second_phone?: string | null, note?: string | null, participants: { __typename?: 'PaginatedAcademyParticipant', data: Array<{ __typename?: 'AcademyParticipant', academy_participant_id: string, name?: string | null, last_name?: string | null, status: AcademyParticipantStatusEnum, special_price?: number | null, created_at: Date, image?: { __typename?: 'File', url: string } | null, academy_group?: { __typename?: 'AcademyGroup', academy_group_id: string, color?: string | null, name?: string | null } | null }>, pageInfo: { __typename?: 'PageInfo', pageCount: number, totalCount: number } }, invoices: { __typename?: 'PaginatedAcademyInvoice', data: Array<{ __typename?: 'AcademyInvoice', academy_invoice_id: string, paid_amount: number, amount_to_pay: number, year: number, month: number, is_delivered?: boolean | null, payment_status: PaymentStatusEnum, created_at: Date, academy_participant?: { __typename?: 'AcademyParticipant', name?: string | null } | null }>, pageInfo: { __typename?: 'PageInfo', pageCount: number, totalCount: number } } } | null };

export type DetailsGuadianQueryVariables = Exact<{
  uniqueInput: UniqueInput;
}>;


export type DetailsGuadianQuery = { __typename?: 'Query', academyGuardian?: { __typename?: 'AcademyGuardian', email?: string | null, first_name?: string | null, last_name?: string | null, phone?: string | null, second_phone?: string | null, job?: string | null, note?: string | null, academy_guardian_id: string, identifier: string } | null };

export type StadiumPermissionsQueryVariables = Exact<{ [key: string]: never; }>;


export type StadiumPermissionsQuery = { __typename?: 'Query', stadiumPermissions: { __typename?: 'PaginatedStadiumPermission', data: Array<{ __typename?: 'StadiumPermission', stadium_permission_id: string, stadium_permission_code: StadiumPermissionCodeEnum, name: string, description?: string | null }> } };

export type CreateStadiumRoleMutationVariables = Exact<{
  createStadiumRoleInput: CreateStadiumRoleInput;
}>;


export type CreateStadiumRoleMutation = { __typename?: 'Mutation', createStadiumRole: { __typename?: 'StadiumRole', name: string } };

export type UpdateStadiumRoleMutationVariables = Exact<{
  updateStadiumRoleInput: UpdateStadiumRoleInput;
}>;


export type UpdateStadiumRoleMutation = { __typename?: 'Mutation', updateStadiumRole: { __typename?: 'StadiumRole', name: string } };

export type StadiumRolesQueryVariables = Exact<{
  paginationInput?: InputMaybe<PaginationInput>;
  stadiumRoleFindOptionsInput?: InputMaybe<StadiumRoleFindOptionsInput>;
}>;


export type StadiumRolesQuery = { __typename?: 'Query', stadiumRoles: { __typename?: 'PaginatedStadiumRole', data: Array<{ __typename?: 'StadiumRole', created_at: Date, description?: string | null, is_coach: boolean, name: string, stadium_role_id: string, stadium_id?: string | null, permissions: { __typename?: 'PaginatedStadiumPermission', data: Array<{ __typename?: 'StadiumPermission', stadium_permission_code: StadiumPermissionCodeEnum }> } }>, pageInfo: { __typename?: 'PageInfo', pageCount: number, totalCount: number } } };

export type DeleteStadiumRoleMutationVariables = Exact<{
  uniqueInput: UniqueInput;
}>;


export type DeleteStadiumRoleMutation = { __typename?: 'Mutation', deleteStadiumRole: { __typename?: 'StadiumRole', name: string } };

export type StadiumRoleQueryVariables = Exact<{
  uniqueInput: UniqueInput;
}>;


export type StadiumRoleQuery = { __typename?: 'Query', stadiumRole?: { __typename?: 'StadiumRole', created_at: Date, description?: string | null, is_coach: boolean, name: string, permissions: { __typename?: 'PaginatedStadiumPermission', data: Array<{ __typename?: 'StadiumPermission', name: string, stadium_permission_id: string, stadium_permission_code: StadiumPermissionCodeEnum }> } } | null };

export type CurrentStadiumStatsQueryVariables = Exact<{
  currentStadiumStatsInput: CurrentStadiumStatsInput;
}>;


export type CurrentStadiumStatsQuery = { __typename?: 'Query', currentStadiumStats: { __typename?: 'StadiumStats', absent_participants: number, paid_invoices: number, pending_events: number, present_participants: number, total_invoices: number, grouped_net_income: Array<{ __typename?: 'NetIncomeGroup', month?: number | null, net_income: number, total_income: number, total_outcome: number, year?: number | null, day?: number | null, hour?: number | null }> } };

export type GetMyStadiumQueryVariables = Exact<{
  uniqueInput: UniqueInput;
  paginationInput?: InputMaybe<PaginationInput>;
}>;


export type GetMyStadiumQuery = { __typename?: 'Query', myStadium: { __typename?: 'Stadium', stadium_id: string, phone?: string | null, name: string, status: StadiumStatusEnum, academy_insurance_price?: number | null, academy_monthly_price?: number | null, academy_registration_fee?: number | null, max_allowed_absences: number, description?: string | null, is_default: boolean, opening_time?: Date | null, closing_time?: Date | null, email?: string | null, images: { __typename?: 'PaginatedFile', data: Array<{ __typename?: 'File', url: string, preview: string, id: string, name: string }> }, cover?: { __typename?: 'File', url: string, preview: string, id: string, name: string } | null, logo?: { __typename?: 'File', url: string, preview: string, id: string, name: string } | null, address?: { __typename?: 'StadiumAddress', longitude?: number | null, latitude?: number | null, post_code?: string | null, custom_value?: string | null } | null, turfs: { __typename?: 'PaginatedTurf', pageInfo: { __typename?: 'PageInfo', pageCount: number, totalCount: number }, data: Array<{ __typename?: 'Turf', length?: number | null, width?: number | null, turf_id: string, price: number, players_capacity?: number | null, created_at: Date, name: string, status: TurfStatusEnum, type: TurfTypeEnum }> } } };

export type GetStadiumQueryVariables = Exact<{
  uniqueInput: UniqueInput;
  paginationInput?: InputMaybe<PaginationInput>;
}>;


export type GetStadiumQuery = { __typename?: 'Query', stadium: { __typename?: 'Stadium', phone?: string | null, name: string, status: StadiumStatusEnum, description?: string | null, has_academy_feature: boolean, has_employment_feature: boolean, has_online_payment: boolean, images: { __typename?: 'PaginatedFile', data: Array<{ __typename?: 'File', url: string, file_id: string }> }, cover?: { __typename?: 'File', url: string, file_id: string } | null, logo?: { __typename?: 'File', url: string } | null, user: { __typename?: 'User', first_name: string, last_name: string, profile_image?: { __typename?: 'File', url: string } | null }, address?: { __typename?: 'StadiumAddress', longitude?: number | null, latitude?: number | null, post_code?: string | null, custom_value?: string | null } | null, turfs: { __typename?: 'PaginatedTurf', pageInfo: { __typename?: 'PageInfo', pageCount: number, totalCount: number }, data: Array<{ __typename?: 'Turf', length?: number | null, width?: number | null, turf_id: string, price: number, players_capacity?: number | null, created_at: Date, name: string, status: TurfStatusEnum }> } } };

export type UpdateStadiumStatusMutationVariables = Exact<{
  input: UpdateStadiumStatusInput;
}>;


export type UpdateStadiumStatusMutation = { __typename?: 'Mutation', updateStadiumStatus: { __typename?: 'Stadium', name: string } };

export type MakeDefaultStadiumMutationVariables = Exact<{
  input: UniqueInput;
}>;


export type MakeDefaultStadiumMutation = { __typename?: 'Mutation', makeDefaultStadium: { __typename?: 'Stadium', name: string } };

export type GetStadiumsQueryVariables = Exact<{
  paginationInput?: InputMaybe<PaginationInput>;
  stadiumFindOptionsInput?: InputMaybe<StadiumFindOptionsInput>;
}>;


export type GetStadiumsQuery = { __typename?: 'Query', stadiums: { __typename?: 'PaginatedStadium', data: Array<{ __typename?: 'Stadium', description?: string | null, email?: string | null, is_default: boolean, name: string, phone?: string | null, stadium_id: string, status: StadiumStatusEnum }>, pageInfo: { __typename?: 'PageInfo', pageCount: number, totalCount: number } } };

export type RegisterStadiumMutationVariables = Exact<{
  input: RegisterStadiumInput;
}>;


export type RegisterStadiumMutation = { __typename?: 'Mutation', registerStadium: { __typename?: 'Stadium', stadium_id: string } };

export type GetMyStadiumsQueryVariables = Exact<{
  paginationInput?: InputMaybe<PaginationInput>;
  stadiumFindOptionsInput?: InputMaybe<StadiumFindOptionsInput>;
}>;


export type GetMyStadiumsQuery = { __typename?: 'Query', myStadiums: { __typename?: 'PaginatedStadium', data: Array<{ __typename?: 'Stadium', description?: string | null, email?: string | null, is_default: boolean, name: string, phone?: string | null, stadium_id: string, status: StadiumStatusEnum, opening_time?: Date | null, closing_time?: Date | null, cover?: { __typename?: 'File', url: string } | null }> } };

export type SwitchStadiumMutationVariables = Exact<{
  input: SwitchStadiumInput;
}>;


export type SwitchStadiumMutation = { __typename?: 'Mutation', switchStadium: { __typename?: 'SignedIn', next_step: AuthNextStepEnum, token?: string | null, refresh_token?: string | null, email?: string | null } };

export type CreateStadiumMutationVariables = Exact<{
  input: CreateStadiumInput;
}>;


export type CreateStadiumMutation = { __typename?: 'Mutation', createStadium: { __typename?: 'Stadium', stadium_id: string, name: string, email?: string | null, phone?: string | null, description?: string | null, status: StadiumStatusEnum, is_default: boolean, user: { __typename?: 'User', user_id: string, user_name: string, first_name: string, last_name: string, force_reset_password: boolean, two_factor_auth: boolean } } };

export type UpdateStadiumMutationVariables = Exact<{
  input: UpdateStadiumInput;
}>;


export type UpdateStadiumMutation = { __typename?: 'Mutation', updateMyStadium: { __typename?: 'Stadium', updated_at: Date } };

export type AddManualPaymentToEventMutationVariables = Exact<{
  addPaymentStadiumEventInput: AddPaymentInput;
}>;


export type AddManualPaymentToEventMutation = { __typename?: 'Mutation', addManualPaymentToEvent: { __typename?: 'StadiumEvent', created_at: Date } };

export type UpdateStadiumTransactionMutationVariables = Exact<{
  updateStadiumTransactionInput: UpdateStadiumTransactionInput;
}>;


export type UpdateStadiumTransactionMutation = { __typename?: 'Mutation', updateStadiumTransaction: { __typename?: 'StadiumTransaction', created_at: Date } };

export type CancelStadiumTransactionMutationVariables = Exact<{
  uniqueInput: UniqueInput;
}>;


export type CancelStadiumTransactionMutation = { __typename?: 'Mutation', cancelStadiumTransaction: { __typename?: 'StadiumTransaction', created_at: Date } };

export type MyTurfQueryVariables = Exact<{
  paginationInput?: InputMaybe<PaginationInput>;
  turfFindOptionsInput?: InputMaybe<TurfFindOptionsInput>;
}>;


export type MyTurfQuery = { __typename?: 'Query', findAllTurf: { __typename?: 'PaginatedTurf', data: Array<{ __typename?: 'Turf', created_at: Date, updated_at: Date, turf_id: string, name: string, description?: string | null, width?: number | null, length?: number | null, players_capacity?: number | null, price: number, status: TurfStatusEnum }>, pageInfo: { __typename?: 'PageInfo', pageCount: number, totalCount: number } } };

export type GetTurfQueryVariables = Exact<{
  turfFindOptionsInput?: InputMaybe<TurfFindOptionsInput>;
}>;


export type GetTurfQuery = { __typename?: 'Query', findAllTurf: { __typename?: 'PaginatedTurf', data: Array<{ __typename?: 'Turf', turf_id: string, name: string, description?: string | null, width?: number | null, length?: number | null, players_capacity?: number | null, price: number, status: TurfStatusEnum, type: TurfTypeEnum }> } };

export type CreateTurfMutationVariables = Exact<{
  input: CreateTurfInput;
}>;


export type CreateTurfMutation = { __typename?: 'Mutation', createTurf: { __typename?: 'Turf', name: string } };

export type UpdateTurfMutationVariables = Exact<{
  updateTurfInput: UpdateTurfInput;
}>;


export type UpdateTurfMutation = { __typename?: 'Mutation', updateTurf: { __typename?: 'Turf', description?: string | null } };

export type UpdateMyTurfStatusMutationVariables = Exact<{
  input: UniqueInput;
}>;


export type UpdateMyTurfStatusMutation = { __typename?: 'Mutation', updateMyTurfStatus: { __typename?: 'Turf', status: TurfStatusEnum } };

export type DeleteAccountMutationVariables = Exact<{
  input: DeleteAccountInput;
}>;


export type DeleteAccountMutation = { __typename?: 'Mutation', deleteMyAccount: { __typename?: 'User', user_id: string } };

export type GetUsersQueryVariables = Exact<{
  paginationInput?: InputMaybe<PaginationInput>;
  userFindOptionsInput?: InputMaybe<UserFindOptionsInput>;
}>;


export type GetUsersQuery = { __typename?: 'Query', users: { __typename?: 'PaginatedUser', data: Array<{ __typename?: 'User', last_name: string, user_id: string, created_at: Date, first_name: string, current_stadium_role?: { __typename?: 'StadiumRole', stadium_role_id: string } | null, phoneNumber?: { __typename?: 'PhoneNumber', phone_number_value: string } | null, email: { __typename?: 'Email', is_validated: boolean, email_value: string } }>, pageInfo: { __typename?: 'PageInfo', pageCount: number, totalCount: number } } };

export type GetMyProfileQueryVariables = Exact<{
  turfFindOptionsInput?: InputMaybe<TurfFindOptionsInput>;
}>;


export type GetMyProfileQuery = { __typename?: 'Query', getMyProfile: { __typename?: 'User', user_id: string, user_name: string, first_name: string, last_name: string, force_reset_password: boolean, two_factor_auth: boolean, is_new: boolean, is_admin: boolean, email: { __typename?: 'Email', email_id: string, email_value: string, is_validated: boolean }, stadiums: { __typename?: 'PaginatedStadium', data: Array<{ __typename?: 'Stadium', stadium_id: string, status: StadiumStatusEnum }> }, currentStadium?: { __typename?: 'Stadium', name: string, stadium_id: string, user_id: string, session_duration_in_seconds: number, has_academy_feature: boolean, has_employment_feature: boolean, turfs: { __typename?: 'PaginatedTurf', data: Array<{ __typename?: 'Turf', name: string, turf_id: string, price: number }> }, cover?: { __typename?: 'File', url: string } | null } | null, current_stadium_permissions?: { __typename?: 'PaginatedStadiumPermission', data: Array<{ __typename?: 'StadiumPermission', stadium_permission_code: StadiumPermissionCodeEnum }> } | null, profile_image?: { __typename?: 'File', url: string } | null } };

export type UpdateProfileMutationVariables = Exact<{
  input: UpdateProfileInput;
}>;


export type UpdateProfileMutation = { __typename?: 'Mutation', updateProfile: { __typename?: 'User', user_id: string } };

export type DeleteUserMutationVariables = Exact<{
  input: UniqueInput;
}>;


export type DeleteUserMutation = { __typename?: 'Mutation', deleteUser: { __typename?: 'User', user_id: string } };


export const UpdateAcademyEventAttendanceDocument = gql`
    mutation updateAcademyEventAttendance($updateAcademyEventAttendanceInput: UpdateAcademyEventAttendanceInput!) {
  updateAcademyEventAttendance(
    updateAcademyEventAttendanceInput: $updateAcademyEventAttendanceInput
  ) {
    academy_event_attendance_id
  }
}
    `;
export type UpdateAcademyEventAttendanceMutationFn = Apollo.MutationFunction<UpdateAcademyEventAttendanceMutation, UpdateAcademyEventAttendanceMutationVariables>;

/**
 * __useUpdateAcademyEventAttendanceMutation__
 *
 * To run a mutation, you first call `useUpdateAcademyEventAttendanceMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateAcademyEventAttendanceMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateAcademyEventAttendanceMutation, { data, loading, error }] = useUpdateAcademyEventAttendanceMutation({
 *   variables: {
 *      updateAcademyEventAttendanceInput: // value for 'updateAcademyEventAttendanceInput'
 *   },
 * });
 */
export function useUpdateAcademyEventAttendanceMutation(baseOptions?: Apollo.MutationHookOptions<UpdateAcademyEventAttendanceMutation, UpdateAcademyEventAttendanceMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateAcademyEventAttendanceMutation, UpdateAcademyEventAttendanceMutationVariables>(UpdateAcademyEventAttendanceDocument, options);
      }
export type UpdateAcademyEventAttendanceMutationHookResult = ReturnType<typeof useUpdateAcademyEventAttendanceMutation>;
export type UpdateAcademyEventAttendanceMutationResult = Apollo.MutationResult<UpdateAcademyEventAttendanceMutation>;
export type UpdateAcademyEventAttendanceMutationOptions = Apollo.BaseMutationOptions<UpdateAcademyEventAttendanceMutation, UpdateAcademyEventAttendanceMutationVariables>;
export const AcademyEventAttendancesDocument = gql`
    query AcademyEventAttendances($paginationInput: PaginationInput, $academyEventAttendanceFindOptionsInput: AcademyEventAttendanceFindOptionsInput) {
  academyEventAttendances(
    paginationInput: $paginationInput
    academyEventAttendanceFindOptionsInput: $academyEventAttendanceFindOptionsInput
  ) {
    data {
      updated_at
      stadium_id
      stadium_event_id
      stadium_event {
        name
        coach {
          optional_name
          optional_last_name
        }
      }
      presence_status
      note
      created_at
      academy_participant_id
      academy_participant {
        image {
          url
        }
        last_name
        name
        special_price
        status
        academy_group {
          name
          academy_group_id
          color
        }
        academy_group_id
      }
      academy_event_attendance_id
    }
    pageInfo {
      pageCount
      totalCount
    }
  }
}
    `;

/**
 * __useAcademyEventAttendancesQuery__
 *
 * To run a query within a React component, call `useAcademyEventAttendancesQuery` and pass it any options that fit your needs.
 * When your component renders, `useAcademyEventAttendancesQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useAcademyEventAttendancesQuery({
 *   variables: {
 *      paginationInput: // value for 'paginationInput'
 *      academyEventAttendanceFindOptionsInput: // value for 'academyEventAttendanceFindOptionsInput'
 *   },
 * });
 */
export function useAcademyEventAttendancesQuery(baseOptions?: Apollo.QueryHookOptions<AcademyEventAttendancesQuery, AcademyEventAttendancesQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<AcademyEventAttendancesQuery, AcademyEventAttendancesQueryVariables>(AcademyEventAttendancesDocument, options);
      }
export function useAcademyEventAttendancesLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<AcademyEventAttendancesQuery, AcademyEventAttendancesQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<AcademyEventAttendancesQuery, AcademyEventAttendancesQueryVariables>(AcademyEventAttendancesDocument, options);
        }
export function useAcademyEventAttendancesSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<AcademyEventAttendancesQuery, AcademyEventAttendancesQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<AcademyEventAttendancesQuery, AcademyEventAttendancesQueryVariables>(AcademyEventAttendancesDocument, options);
        }
export type AcademyEventAttendancesQueryHookResult = ReturnType<typeof useAcademyEventAttendancesQuery>;
export type AcademyEventAttendancesLazyQueryHookResult = ReturnType<typeof useAcademyEventAttendancesLazyQuery>;
export type AcademyEventAttendancesSuspenseQueryHookResult = ReturnType<typeof useAcademyEventAttendancesSuspenseQuery>;
export type AcademyEventAttendancesQueryResult = Apollo.QueryResult<AcademyEventAttendancesQuery, AcademyEventAttendancesQueryVariables>;
export const CreateAcademyEventAttendanceDocument = gql`
    mutation createAcademyEventAttendance($createAcademyEventAttendanceInput: CreateAcademyEventAttendanceInput!) {
  createAcademyEventAttendance(
    createAcademyEventAttendanceInput: $createAcademyEventAttendanceInput
  ) {
    created_at
  }
}
    `;
export type CreateAcademyEventAttendanceMutationFn = Apollo.MutationFunction<CreateAcademyEventAttendanceMutation, CreateAcademyEventAttendanceMutationVariables>;

/**
 * __useCreateAcademyEventAttendanceMutation__
 *
 * To run a mutation, you first call `useCreateAcademyEventAttendanceMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateAcademyEventAttendanceMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createAcademyEventAttendanceMutation, { data, loading, error }] = useCreateAcademyEventAttendanceMutation({
 *   variables: {
 *      createAcademyEventAttendanceInput: // value for 'createAcademyEventAttendanceInput'
 *   },
 * });
 */
export function useCreateAcademyEventAttendanceMutation(baseOptions?: Apollo.MutationHookOptions<CreateAcademyEventAttendanceMutation, CreateAcademyEventAttendanceMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateAcademyEventAttendanceMutation, CreateAcademyEventAttendanceMutationVariables>(CreateAcademyEventAttendanceDocument, options);
      }
export type CreateAcademyEventAttendanceMutationHookResult = ReturnType<typeof useCreateAcademyEventAttendanceMutation>;
export type CreateAcademyEventAttendanceMutationResult = Apollo.MutationResult<CreateAcademyEventAttendanceMutation>;
export type CreateAcademyEventAttendanceMutationOptions = Apollo.BaseMutationOptions<CreateAcademyEventAttendanceMutation, CreateAcademyEventAttendanceMutationVariables>;
export const DeleteAcademyEventAttendanceDocument = gql`
    mutation deleteAcademyEventAttendance($uniqueInput: UniqueInput!) {
  deleteAcademyEventAttendance(uniqueInput: $uniqueInput) {
    created_at
  }
}
    `;
export type DeleteAcademyEventAttendanceMutationFn = Apollo.MutationFunction<DeleteAcademyEventAttendanceMutation, DeleteAcademyEventAttendanceMutationVariables>;

/**
 * __useDeleteAcademyEventAttendanceMutation__
 *
 * To run a mutation, you first call `useDeleteAcademyEventAttendanceMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteAcademyEventAttendanceMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteAcademyEventAttendanceMutation, { data, loading, error }] = useDeleteAcademyEventAttendanceMutation({
 *   variables: {
 *      uniqueInput: // value for 'uniqueInput'
 *   },
 * });
 */
export function useDeleteAcademyEventAttendanceMutation(baseOptions?: Apollo.MutationHookOptions<DeleteAcademyEventAttendanceMutation, DeleteAcademyEventAttendanceMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<DeleteAcademyEventAttendanceMutation, DeleteAcademyEventAttendanceMutationVariables>(DeleteAcademyEventAttendanceDocument, options);
      }
export type DeleteAcademyEventAttendanceMutationHookResult = ReturnType<typeof useDeleteAcademyEventAttendanceMutation>;
export type DeleteAcademyEventAttendanceMutationResult = Apollo.MutationResult<DeleteAcademyEventAttendanceMutation>;
export type DeleteAcademyEventAttendanceMutationOptions = Apollo.BaseMutationOptions<DeleteAcademyEventAttendanceMutation, DeleteAcademyEventAttendanceMutationVariables>;
export const CreateAcademyGroupDocument = gql`
    mutation createAcademyGroup($createAcademyGroupInput: CreateAcademyGroupInput!) {
  createAcademyGroup(createAcademyGroupInput: $createAcademyGroupInput) {
    name
  }
}
    `;
export type CreateAcademyGroupMutationFn = Apollo.MutationFunction<CreateAcademyGroupMutation, CreateAcademyGroupMutationVariables>;

/**
 * __useCreateAcademyGroupMutation__
 *
 * To run a mutation, you first call `useCreateAcademyGroupMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateAcademyGroupMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createAcademyGroupMutation, { data, loading, error }] = useCreateAcademyGroupMutation({
 *   variables: {
 *      createAcademyGroupInput: // value for 'createAcademyGroupInput'
 *   },
 * });
 */
export function useCreateAcademyGroupMutation(baseOptions?: Apollo.MutationHookOptions<CreateAcademyGroupMutation, CreateAcademyGroupMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateAcademyGroupMutation, CreateAcademyGroupMutationVariables>(CreateAcademyGroupDocument, options);
      }
export type CreateAcademyGroupMutationHookResult = ReturnType<typeof useCreateAcademyGroupMutation>;
export type CreateAcademyGroupMutationResult = Apollo.MutationResult<CreateAcademyGroupMutation>;
export type CreateAcademyGroupMutationOptions = Apollo.BaseMutationOptions<CreateAcademyGroupMutation, CreateAcademyGroupMutationVariables>;
export const AcademyGroupsDocument = gql`
    query academyGroups($academyGroupFindOptionsInput: AcademyGroupFindOptionsInput, $paginationInput: PaginationInput) {
  academyGroups(
    academyGroupFindOptionsInput: $academyGroupFindOptionsInput
    paginationInput: $paginationInput
  ) {
    data {
      academy_group_id
      created_at
      name
      description
      color
      involved_coaches {
        pageInfo {
          totalCount
        }
      }
      participants {
        pageInfo {
          totalCount
        }
      }
    }
    pageInfo {
      pageCount
      totalCount
    }
  }
}
    `;

/**
 * __useAcademyGroupsQuery__
 *
 * To run a query within a React component, call `useAcademyGroupsQuery` and pass it any options that fit your needs.
 * When your component renders, `useAcademyGroupsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useAcademyGroupsQuery({
 *   variables: {
 *      academyGroupFindOptionsInput: // value for 'academyGroupFindOptionsInput'
 *      paginationInput: // value for 'paginationInput'
 *   },
 * });
 */
export function useAcademyGroupsQuery(baseOptions?: Apollo.QueryHookOptions<AcademyGroupsQuery, AcademyGroupsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<AcademyGroupsQuery, AcademyGroupsQueryVariables>(AcademyGroupsDocument, options);
      }
export function useAcademyGroupsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<AcademyGroupsQuery, AcademyGroupsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<AcademyGroupsQuery, AcademyGroupsQueryVariables>(AcademyGroupsDocument, options);
        }
export function useAcademyGroupsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<AcademyGroupsQuery, AcademyGroupsQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<AcademyGroupsQuery, AcademyGroupsQueryVariables>(AcademyGroupsDocument, options);
        }
export type AcademyGroupsQueryHookResult = ReturnType<typeof useAcademyGroupsQuery>;
export type AcademyGroupsLazyQueryHookResult = ReturnType<typeof useAcademyGroupsLazyQuery>;
export type AcademyGroupsSuspenseQueryHookResult = ReturnType<typeof useAcademyGroupsSuspenseQuery>;
export type AcademyGroupsQueryResult = Apollo.QueryResult<AcademyGroupsQuery, AcademyGroupsQueryVariables>;
export const UpdateAcademyGroupDocument = gql`
    mutation updateAcademyGroup($updateAcademyGroupInput: UpdateAcademyGroupInput!) {
  updateAcademyGroup(updateAcademyGroupInput: $updateAcademyGroupInput) {
    name
  }
}
    `;
export type UpdateAcademyGroupMutationFn = Apollo.MutationFunction<UpdateAcademyGroupMutation, UpdateAcademyGroupMutationVariables>;

/**
 * __useUpdateAcademyGroupMutation__
 *
 * To run a mutation, you first call `useUpdateAcademyGroupMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateAcademyGroupMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateAcademyGroupMutation, { data, loading, error }] = useUpdateAcademyGroupMutation({
 *   variables: {
 *      updateAcademyGroupInput: // value for 'updateAcademyGroupInput'
 *   },
 * });
 */
export function useUpdateAcademyGroupMutation(baseOptions?: Apollo.MutationHookOptions<UpdateAcademyGroupMutation, UpdateAcademyGroupMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateAcademyGroupMutation, UpdateAcademyGroupMutationVariables>(UpdateAcademyGroupDocument, options);
      }
export type UpdateAcademyGroupMutationHookResult = ReturnType<typeof useUpdateAcademyGroupMutation>;
export type UpdateAcademyGroupMutationResult = Apollo.MutationResult<UpdateAcademyGroupMutation>;
export type UpdateAcademyGroupMutationOptions = Apollo.BaseMutationOptions<UpdateAcademyGroupMutation, UpdateAcademyGroupMutationVariables>;
export const DeleteAcademyGroupDocument = gql`
    mutation deleteAcademyGroup($uniqueInput: UniqueInput!) {
  deleteAcademyGroup(uniqueInput: $uniqueInput) {
    name
  }
}
    `;
export type DeleteAcademyGroupMutationFn = Apollo.MutationFunction<DeleteAcademyGroupMutation, DeleteAcademyGroupMutationVariables>;

/**
 * __useDeleteAcademyGroupMutation__
 *
 * To run a mutation, you first call `useDeleteAcademyGroupMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteAcademyGroupMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteAcademyGroupMutation, { data, loading, error }] = useDeleteAcademyGroupMutation({
 *   variables: {
 *      uniqueInput: // value for 'uniqueInput'
 *   },
 * });
 */
export function useDeleteAcademyGroupMutation(baseOptions?: Apollo.MutationHookOptions<DeleteAcademyGroupMutation, DeleteAcademyGroupMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<DeleteAcademyGroupMutation, DeleteAcademyGroupMutationVariables>(DeleteAcademyGroupDocument, options);
      }
export type DeleteAcademyGroupMutationHookResult = ReturnType<typeof useDeleteAcademyGroupMutation>;
export type DeleteAcademyGroupMutationResult = Apollo.MutationResult<DeleteAcademyGroupMutation>;
export type DeleteAcademyGroupMutationOptions = Apollo.BaseMutationOptions<DeleteAcademyGroupMutation, DeleteAcademyGroupMutationVariables>;
export const AcademyGroupDocument = gql`
    query academyGroup($uniqueInput: UniqueInput!, $paginationInput: PaginationInput, $stadiumEventFindOptionsInput: StadiumEventFindOptionsInput) {
  academyGroup(uniqueInput: $uniqueInput) {
    name
    description
    color
    academy_group_id
    stadium_events(
      paginationInput: $paginationInput
      stadiumEventFindOptionsInput: $stadiumEventFindOptionsInput
    ) {
      data {
        coach {
          employee {
            first_name
            last_name
          }
          optional_name
        }
        order_in_group
        status
        approval_status
        stadium_event_id
        start_date_time
        end_date_time
        turf {
          name
        }
      }
      pageInfo {
        pageCount
        totalCount
      }
    }
  }
}
    `;

/**
 * __useAcademyGroupQuery__
 *
 * To run a query within a React component, call `useAcademyGroupQuery` and pass it any options that fit your needs.
 * When your component renders, `useAcademyGroupQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useAcademyGroupQuery({
 *   variables: {
 *      uniqueInput: // value for 'uniqueInput'
 *      paginationInput: // value for 'paginationInput'
 *      stadiumEventFindOptionsInput: // value for 'stadiumEventFindOptionsInput'
 *   },
 * });
 */
export function useAcademyGroupQuery(baseOptions: Apollo.QueryHookOptions<AcademyGroupQuery, AcademyGroupQueryVariables> & ({ variables: AcademyGroupQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<AcademyGroupQuery, AcademyGroupQueryVariables>(AcademyGroupDocument, options);
      }
export function useAcademyGroupLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<AcademyGroupQuery, AcademyGroupQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<AcademyGroupQuery, AcademyGroupQueryVariables>(AcademyGroupDocument, options);
        }
export function useAcademyGroupSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<AcademyGroupQuery, AcademyGroupQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<AcademyGroupQuery, AcademyGroupQueryVariables>(AcademyGroupDocument, options);
        }
export type AcademyGroupQueryHookResult = ReturnType<typeof useAcademyGroupQuery>;
export type AcademyGroupLazyQueryHookResult = ReturnType<typeof useAcademyGroupLazyQuery>;
export type AcademyGroupSuspenseQueryHookResult = ReturnType<typeof useAcademyGroupSuspenseQuery>;
export type AcademyGroupQueryResult = Apollo.QueryResult<AcademyGroupQuery, AcademyGroupQueryVariables>;
export const AcademyInvoicesDocument = gql`
    query academyInvoices($paginationInput: PaginationInput, $academyInvoiceFindOptionsInput: AcademyInvoiceFindOptionsInput) {
  academyInvoices(
    paginationInput: $paginationInput
    academyInvoiceFindOptionsInput: $academyInvoiceFindOptionsInput
  ) {
    data {
      academy_invoice_id
      amount_to_pay
      type
      month
      year
      payment_status
      created_at
      academy_participant {
        name
        last_name
        academy_guardian {
          first_name
          last_name
          phone
        }
      }
    }
    pageInfo {
      pageCount
      totalCount
    }
  }
}
    `;

/**
 * __useAcademyInvoicesQuery__
 *
 * To run a query within a React component, call `useAcademyInvoicesQuery` and pass it any options that fit your needs.
 * When your component renders, `useAcademyInvoicesQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useAcademyInvoicesQuery({
 *   variables: {
 *      paginationInput: // value for 'paginationInput'
 *      academyInvoiceFindOptionsInput: // value for 'academyInvoiceFindOptionsInput'
 *   },
 * });
 */
export function useAcademyInvoicesQuery(baseOptions?: Apollo.QueryHookOptions<AcademyInvoicesQuery, AcademyInvoicesQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<AcademyInvoicesQuery, AcademyInvoicesQueryVariables>(AcademyInvoicesDocument, options);
      }
export function useAcademyInvoicesLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<AcademyInvoicesQuery, AcademyInvoicesQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<AcademyInvoicesQuery, AcademyInvoicesQueryVariables>(AcademyInvoicesDocument, options);
        }
export function useAcademyInvoicesSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<AcademyInvoicesQuery, AcademyInvoicesQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<AcademyInvoicesQuery, AcademyInvoicesQueryVariables>(AcademyInvoicesDocument, options);
        }
export type AcademyInvoicesQueryHookResult = ReturnType<typeof useAcademyInvoicesQuery>;
export type AcademyInvoicesLazyQueryHookResult = ReturnType<typeof useAcademyInvoicesLazyQuery>;
export type AcademyInvoicesSuspenseQueryHookResult = ReturnType<typeof useAcademyInvoicesSuspenseQuery>;
export type AcademyInvoicesQueryResult = Apollo.QueryResult<AcademyInvoicesQuery, AcademyInvoicesQueryVariables>;
export const AcademyInvoiceDocument = gql`
    query academyInvoice($uniqueInput: UniqueInput!, $paginationInput: PaginationInput, $stadiumTransactionFindOptionsInput: StadiumTransactionFindOptionsInput) {
  academyInvoice(uniqueInput: $uniqueInput) {
    academy_invoice_id
    amount_to_pay
    paid_amount
    type
    year
    month
    transactions(
      paginationInput: $paginationInput
      StadiumTransactionFindOptionsInput: $stadiumTransactionFindOptionsInput
    ) {
      data {
        stadium_transaction_id
        status
        amount
        created_at
        payment_method
        issued_at
      }
      pageInfo {
        pageCount
        totalCount
      }
    }
    academy_participant {
      name
      last_name
      academy_participant_id
      academy_group {
        color
        academy_group_id
      }
    }
    academy_guardian {
      email
      first_name
      last_name
      academy_guardian_id
    }
  }
}
    `;

/**
 * __useAcademyInvoiceQuery__
 *
 * To run a query within a React component, call `useAcademyInvoiceQuery` and pass it any options that fit your needs.
 * When your component renders, `useAcademyInvoiceQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useAcademyInvoiceQuery({
 *   variables: {
 *      uniqueInput: // value for 'uniqueInput'
 *      paginationInput: // value for 'paginationInput'
 *      stadiumTransactionFindOptionsInput: // value for 'stadiumTransactionFindOptionsInput'
 *   },
 * });
 */
export function useAcademyInvoiceQuery(baseOptions: Apollo.QueryHookOptions<AcademyInvoiceQuery, AcademyInvoiceQueryVariables> & ({ variables: AcademyInvoiceQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<AcademyInvoiceQuery, AcademyInvoiceQueryVariables>(AcademyInvoiceDocument, options);
      }
export function useAcademyInvoiceLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<AcademyInvoiceQuery, AcademyInvoiceQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<AcademyInvoiceQuery, AcademyInvoiceQueryVariables>(AcademyInvoiceDocument, options);
        }
export function useAcademyInvoiceSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<AcademyInvoiceQuery, AcademyInvoiceQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<AcademyInvoiceQuery, AcademyInvoiceQueryVariables>(AcademyInvoiceDocument, options);
        }
export type AcademyInvoiceQueryHookResult = ReturnType<typeof useAcademyInvoiceQuery>;
export type AcademyInvoiceLazyQueryHookResult = ReturnType<typeof useAcademyInvoiceLazyQuery>;
export type AcademyInvoiceSuspenseQueryHookResult = ReturnType<typeof useAcademyInvoiceSuspenseQuery>;
export type AcademyInvoiceQueryResult = Apollo.QueryResult<AcademyInvoiceQuery, AcademyInvoiceQueryVariables>;
export const GetParticipantsWithInvoicesDocument = gql`
    query getParticipantsWithInvoices($paginationInput: PaginationInput, $academyInvoiceFindOptionsInput: AcademyInvoiceFindOptionsInput, $academyParticipantFindOptionsInput: AcademyParticipantFindOptionsInput) {
  academyParticipants(
    paginationInput: $paginationInput
    academyParticipantFindOptionsInput: $academyParticipantFindOptionsInput
  ) {
    pageInfo {
      pageCount
      totalCount
    }
    data {
      id: academy_participant_id
      last_name
      name
      invoices(academyInvoiceFindOptionsInput: $academyInvoiceFindOptionsInput) {
        data {
          month
          payment_status
          paid_amount
          amount_to_pay
          type
        }
      }
      academy_guardian {
        last_name
        first_name
        phone
        second_phone
      }
    }
  }
}
    `;

/**
 * __useGetParticipantsWithInvoicesQuery__
 *
 * To run a query within a React component, call `useGetParticipantsWithInvoicesQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetParticipantsWithInvoicesQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetParticipantsWithInvoicesQuery({
 *   variables: {
 *      paginationInput: // value for 'paginationInput'
 *      academyInvoiceFindOptionsInput: // value for 'academyInvoiceFindOptionsInput'
 *      academyParticipantFindOptionsInput: // value for 'academyParticipantFindOptionsInput'
 *   },
 * });
 */
export function useGetParticipantsWithInvoicesQuery(baseOptions?: Apollo.QueryHookOptions<GetParticipantsWithInvoicesQuery, GetParticipantsWithInvoicesQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetParticipantsWithInvoicesQuery, GetParticipantsWithInvoicesQueryVariables>(GetParticipantsWithInvoicesDocument, options);
      }
export function useGetParticipantsWithInvoicesLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetParticipantsWithInvoicesQuery, GetParticipantsWithInvoicesQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetParticipantsWithInvoicesQuery, GetParticipantsWithInvoicesQueryVariables>(GetParticipantsWithInvoicesDocument, options);
        }
export function useGetParticipantsWithInvoicesSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetParticipantsWithInvoicesQuery, GetParticipantsWithInvoicesQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetParticipantsWithInvoicesQuery, GetParticipantsWithInvoicesQueryVariables>(GetParticipantsWithInvoicesDocument, options);
        }
export type GetParticipantsWithInvoicesQueryHookResult = ReturnType<typeof useGetParticipantsWithInvoicesQuery>;
export type GetParticipantsWithInvoicesLazyQueryHookResult = ReturnType<typeof useGetParticipantsWithInvoicesLazyQuery>;
export type GetParticipantsWithInvoicesSuspenseQueryHookResult = ReturnType<typeof useGetParticipantsWithInvoicesSuspenseQuery>;
export type GetParticipantsWithInvoicesQueryResult = Apollo.QueryResult<GetParticipantsWithInvoicesQuery, GetParticipantsWithInvoicesQueryVariables>;
export const AddPaymentAcademyInvoiceDocument = gql`
    mutation addPaymentAcademyInvoice($addPaymentInput: AddPaymentInput!) {
  addPaymentAcademyInvoice(addPaymentInput: $addPaymentInput) {
    academy_invoice_id
  }
}
    `;
export type AddPaymentAcademyInvoiceMutationFn = Apollo.MutationFunction<AddPaymentAcademyInvoiceMutation, AddPaymentAcademyInvoiceMutationVariables>;

/**
 * __useAddPaymentAcademyInvoiceMutation__
 *
 * To run a mutation, you first call `useAddPaymentAcademyInvoiceMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useAddPaymentAcademyInvoiceMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [addPaymentAcademyInvoiceMutation, { data, loading, error }] = useAddPaymentAcademyInvoiceMutation({
 *   variables: {
 *      addPaymentInput: // value for 'addPaymentInput'
 *   },
 * });
 */
export function useAddPaymentAcademyInvoiceMutation(baseOptions?: Apollo.MutationHookOptions<AddPaymentAcademyInvoiceMutation, AddPaymentAcademyInvoiceMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<AddPaymentAcademyInvoiceMutation, AddPaymentAcademyInvoiceMutationVariables>(AddPaymentAcademyInvoiceDocument, options);
      }
export type AddPaymentAcademyInvoiceMutationHookResult = ReturnType<typeof useAddPaymentAcademyInvoiceMutation>;
export type AddPaymentAcademyInvoiceMutationResult = Apollo.MutationResult<AddPaymentAcademyInvoiceMutation>;
export type AddPaymentAcademyInvoiceMutationOptions = Apollo.BaseMutationOptions<AddPaymentAcademyInvoiceMutation, AddPaymentAcademyInvoiceMutationVariables>;
export const DeleteStadiumTransactionDocument = gql`
    mutation deleteStadiumTransaction($uniqueInput: UniqueInput!) {
  deleteStadiumTransaction(uniqueInput: $uniqueInput) {
    academy_invoice_id
  }
}
    `;
export type DeleteStadiumTransactionMutationFn = Apollo.MutationFunction<DeleteStadiumTransactionMutation, DeleteStadiumTransactionMutationVariables>;

/**
 * __useDeleteStadiumTransactionMutation__
 *
 * To run a mutation, you first call `useDeleteStadiumTransactionMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteStadiumTransactionMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteStadiumTransactionMutation, { data, loading, error }] = useDeleteStadiumTransactionMutation({
 *   variables: {
 *      uniqueInput: // value for 'uniqueInput'
 *   },
 * });
 */
export function useDeleteStadiumTransactionMutation(baseOptions?: Apollo.MutationHookOptions<DeleteStadiumTransactionMutation, DeleteStadiumTransactionMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<DeleteStadiumTransactionMutation, DeleteStadiumTransactionMutationVariables>(DeleteStadiumTransactionDocument, options);
      }
export type DeleteStadiumTransactionMutationHookResult = ReturnType<typeof useDeleteStadiumTransactionMutation>;
export type DeleteStadiumTransactionMutationResult = Apollo.MutationResult<DeleteStadiumTransactionMutation>;
export type DeleteStadiumTransactionMutationOptions = Apollo.BaseMutationOptions<DeleteStadiumTransactionMutation, DeleteStadiumTransactionMutationVariables>;
export const CreateAcademyInvoiceDocument = gql`
    mutation createAcademyInvoice($createAcademyInvoiceInput: CreateAcademyInvoiceInput!) {
  createAcademyInvoice(createAcademyInvoiceInput: $createAcademyInvoiceInput) {
    created_at
  }
}
    `;
export type CreateAcademyInvoiceMutationFn = Apollo.MutationFunction<CreateAcademyInvoiceMutation, CreateAcademyInvoiceMutationVariables>;

/**
 * __useCreateAcademyInvoiceMutation__
 *
 * To run a mutation, you first call `useCreateAcademyInvoiceMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateAcademyInvoiceMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createAcademyInvoiceMutation, { data, loading, error }] = useCreateAcademyInvoiceMutation({
 *   variables: {
 *      createAcademyInvoiceInput: // value for 'createAcademyInvoiceInput'
 *   },
 * });
 */
export function useCreateAcademyInvoiceMutation(baseOptions?: Apollo.MutationHookOptions<CreateAcademyInvoiceMutation, CreateAcademyInvoiceMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateAcademyInvoiceMutation, CreateAcademyInvoiceMutationVariables>(CreateAcademyInvoiceDocument, options);
      }
export type CreateAcademyInvoiceMutationHookResult = ReturnType<typeof useCreateAcademyInvoiceMutation>;
export type CreateAcademyInvoiceMutationResult = Apollo.MutationResult<CreateAcademyInvoiceMutation>;
export type CreateAcademyInvoiceMutationOptions = Apollo.BaseMutationOptions<CreateAcademyInvoiceMutation, CreateAcademyInvoiceMutationVariables>;
export const DeleteAcademyInvoiceDocument = gql`
    mutation deleteAcademyInvoice($uniqueInput: UniqueInput!) {
  deleteAcademyInvoice(uniqueInput: $uniqueInput) {
    created_at
  }
}
    `;
export type DeleteAcademyInvoiceMutationFn = Apollo.MutationFunction<DeleteAcademyInvoiceMutation, DeleteAcademyInvoiceMutationVariables>;

/**
 * __useDeleteAcademyInvoiceMutation__
 *
 * To run a mutation, you first call `useDeleteAcademyInvoiceMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteAcademyInvoiceMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteAcademyInvoiceMutation, { data, loading, error }] = useDeleteAcademyInvoiceMutation({
 *   variables: {
 *      uniqueInput: // value for 'uniqueInput'
 *   },
 * });
 */
export function useDeleteAcademyInvoiceMutation(baseOptions?: Apollo.MutationHookOptions<DeleteAcademyInvoiceMutation, DeleteAcademyInvoiceMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<DeleteAcademyInvoiceMutation, DeleteAcademyInvoiceMutationVariables>(DeleteAcademyInvoiceDocument, options);
      }
export type DeleteAcademyInvoiceMutationHookResult = ReturnType<typeof useDeleteAcademyInvoiceMutation>;
export type DeleteAcademyInvoiceMutationResult = Apollo.MutationResult<DeleteAcademyInvoiceMutation>;
export type DeleteAcademyInvoiceMutationOptions = Apollo.BaseMutationOptions<DeleteAcademyInvoiceMutation, DeleteAcademyInvoiceMutationVariables>;
export const UpdateAcademyInvoiceDocument = gql`
    mutation updateAcademyInvoice($updateAcademyInvoiceInput: UpdateAcademyInvoiceInput!) {
  updateAcademyInvoice(updateAcademyInvoiceInput: $updateAcademyInvoiceInput) {
    created_at
  }
}
    `;
export type UpdateAcademyInvoiceMutationFn = Apollo.MutationFunction<UpdateAcademyInvoiceMutation, UpdateAcademyInvoiceMutationVariables>;

/**
 * __useUpdateAcademyInvoiceMutation__
 *
 * To run a mutation, you first call `useUpdateAcademyInvoiceMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateAcademyInvoiceMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateAcademyInvoiceMutation, { data, loading, error }] = useUpdateAcademyInvoiceMutation({
 *   variables: {
 *      updateAcademyInvoiceInput: // value for 'updateAcademyInvoiceInput'
 *   },
 * });
 */
export function useUpdateAcademyInvoiceMutation(baseOptions?: Apollo.MutationHookOptions<UpdateAcademyInvoiceMutation, UpdateAcademyInvoiceMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateAcademyInvoiceMutation, UpdateAcademyInvoiceMutationVariables>(UpdateAcademyInvoiceDocument, options);
      }
export type UpdateAcademyInvoiceMutationHookResult = ReturnType<typeof useUpdateAcademyInvoiceMutation>;
export type UpdateAcademyInvoiceMutationResult = Apollo.MutationResult<UpdateAcademyInvoiceMutation>;
export type UpdateAcademyInvoiceMutationOptions = Apollo.BaseMutationOptions<UpdateAcademyInvoiceMutation, UpdateAcademyInvoiceMutationVariables>;
export const AcademyOutfitsDocument = gql`
    query academyOutfits($paginationInput: PaginationInput, $academyOutfitFindOptionsInput: AcademyOutfitFindOptionsInput, $academyOutfitVariantFindOptionsInput: AcademyOutfitVariantFindOptionsInput, $variantsPaginationInput: PaginationInput) {
  academyOutfits(
    paginationInput: $paginationInput
    academyOutfitFindOptionsInput: $academyOutfitFindOptionsInput
  ) {
    data {
      created_at
      updated_at
      academy_outfit_id
      title
      description
      price
      stadium_id
      image {
        file_id
        url
      }
      variants(
        paginationInput: $variantsPaginationInput
        academyOutfitVariantFindOptionsInput: $academyOutfitVariantFindOptionsInput
      ) {
        data {
          academy_outfit_variant_id
          size
          stock
          available_stock
        }
      }
      available_stock
    }
    pageInfo {
      isFirstPage
      isLastPage
      currentPage
      previousPage
      nextPage
      pageCount
      totalCount
    }
  }
}
    `;

/**
 * __useAcademyOutfitsQuery__
 *
 * To run a query within a React component, call `useAcademyOutfitsQuery` and pass it any options that fit your needs.
 * When your component renders, `useAcademyOutfitsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useAcademyOutfitsQuery({
 *   variables: {
 *      paginationInput: // value for 'paginationInput'
 *      academyOutfitFindOptionsInput: // value for 'academyOutfitFindOptionsInput'
 *      academyOutfitVariantFindOptionsInput: // value for 'academyOutfitVariantFindOptionsInput'
 *      variantsPaginationInput: // value for 'variantsPaginationInput'
 *   },
 * });
 */
export function useAcademyOutfitsQuery(baseOptions?: Apollo.QueryHookOptions<AcademyOutfitsQuery, AcademyOutfitsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<AcademyOutfitsQuery, AcademyOutfitsQueryVariables>(AcademyOutfitsDocument, options);
      }
export function useAcademyOutfitsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<AcademyOutfitsQuery, AcademyOutfitsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<AcademyOutfitsQuery, AcademyOutfitsQueryVariables>(AcademyOutfitsDocument, options);
        }
export function useAcademyOutfitsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<AcademyOutfitsQuery, AcademyOutfitsQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<AcademyOutfitsQuery, AcademyOutfitsQueryVariables>(AcademyOutfitsDocument, options);
        }
export type AcademyOutfitsQueryHookResult = ReturnType<typeof useAcademyOutfitsQuery>;
export type AcademyOutfitsLazyQueryHookResult = ReturnType<typeof useAcademyOutfitsLazyQuery>;
export type AcademyOutfitsSuspenseQueryHookResult = ReturnType<typeof useAcademyOutfitsSuspenseQuery>;
export type AcademyOutfitsQueryResult = Apollo.QueryResult<AcademyOutfitsQuery, AcademyOutfitsQueryVariables>;
export const CreateAcademyOutfitDocument = gql`
    mutation createAcademyOutfit($createAcademyOutfitInput: CreateAcademyOutfitInput!) {
  createAcademyOutfit(createAcademyOutfitInput: $createAcademyOutfitInput) {
    academy_outfit_id
  }
}
    `;
export type CreateAcademyOutfitMutationFn = Apollo.MutationFunction<CreateAcademyOutfitMutation, CreateAcademyOutfitMutationVariables>;

/**
 * __useCreateAcademyOutfitMutation__
 *
 * To run a mutation, you first call `useCreateAcademyOutfitMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateAcademyOutfitMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createAcademyOutfitMutation, { data, loading, error }] = useCreateAcademyOutfitMutation({
 *   variables: {
 *      createAcademyOutfitInput: // value for 'createAcademyOutfitInput'
 *   },
 * });
 */
export function useCreateAcademyOutfitMutation(baseOptions?: Apollo.MutationHookOptions<CreateAcademyOutfitMutation, CreateAcademyOutfitMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateAcademyOutfitMutation, CreateAcademyOutfitMutationVariables>(CreateAcademyOutfitDocument, options);
      }
export type CreateAcademyOutfitMutationHookResult = ReturnType<typeof useCreateAcademyOutfitMutation>;
export type CreateAcademyOutfitMutationResult = Apollo.MutationResult<CreateAcademyOutfitMutation>;
export type CreateAcademyOutfitMutationOptions = Apollo.BaseMutationOptions<CreateAcademyOutfitMutation, CreateAcademyOutfitMutationVariables>;
export const UpdateAcademyOutfitDocument = gql`
    mutation updateAcademyOutfit($updateAcademyOutfitInput: UpdateAcademyOutfitInput!) {
  updateAcademyOutfit(updateAcademyOutfitInput: $updateAcademyOutfitInput) {
    academy_outfit_id
  }
}
    `;
export type UpdateAcademyOutfitMutationFn = Apollo.MutationFunction<UpdateAcademyOutfitMutation, UpdateAcademyOutfitMutationVariables>;

/**
 * __useUpdateAcademyOutfitMutation__
 *
 * To run a mutation, you first call `useUpdateAcademyOutfitMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateAcademyOutfitMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateAcademyOutfitMutation, { data, loading, error }] = useUpdateAcademyOutfitMutation({
 *   variables: {
 *      updateAcademyOutfitInput: // value for 'updateAcademyOutfitInput'
 *   },
 * });
 */
export function useUpdateAcademyOutfitMutation(baseOptions?: Apollo.MutationHookOptions<UpdateAcademyOutfitMutation, UpdateAcademyOutfitMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateAcademyOutfitMutation, UpdateAcademyOutfitMutationVariables>(UpdateAcademyOutfitDocument, options);
      }
export type UpdateAcademyOutfitMutationHookResult = ReturnType<typeof useUpdateAcademyOutfitMutation>;
export type UpdateAcademyOutfitMutationResult = Apollo.MutationResult<UpdateAcademyOutfitMutation>;
export type UpdateAcademyOutfitMutationOptions = Apollo.BaseMutationOptions<UpdateAcademyOutfitMutation, UpdateAcademyOutfitMutationVariables>;
export const DeleteAcademyOutfitDocument = gql`
    mutation deleteAcademyOutfit($uniqueInput: UniqueInput!) {
  deleteAcademyOutfit(uniqueInput: $uniqueInput) {
    created_at
  }
}
    `;
export type DeleteAcademyOutfitMutationFn = Apollo.MutationFunction<DeleteAcademyOutfitMutation, DeleteAcademyOutfitMutationVariables>;

/**
 * __useDeleteAcademyOutfitMutation__
 *
 * To run a mutation, you first call `useDeleteAcademyOutfitMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteAcademyOutfitMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteAcademyOutfitMutation, { data, loading, error }] = useDeleteAcademyOutfitMutation({
 *   variables: {
 *      uniqueInput: // value for 'uniqueInput'
 *   },
 * });
 */
export function useDeleteAcademyOutfitMutation(baseOptions?: Apollo.MutationHookOptions<DeleteAcademyOutfitMutation, DeleteAcademyOutfitMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<DeleteAcademyOutfitMutation, DeleteAcademyOutfitMutationVariables>(DeleteAcademyOutfitDocument, options);
      }
export type DeleteAcademyOutfitMutationHookResult = ReturnType<typeof useDeleteAcademyOutfitMutation>;
export type DeleteAcademyOutfitMutationResult = Apollo.MutationResult<DeleteAcademyOutfitMutation>;
export type DeleteAcademyOutfitMutationOptions = Apollo.BaseMutationOptions<DeleteAcademyOutfitMutation, DeleteAcademyOutfitMutationVariables>;
export const CreateAcademyOutfitVariantDocument = gql`
    mutation createAcademyOutfitVariant($createAcademyOutfitVariantInput: CreateAcademyOutfitVariantInput!) {
  createAcademyOutfitVariant(
    createAcademyOutfitVariantInput: $createAcademyOutfitVariantInput
  ) {
    academy_outfit_variant_id
  }
}
    `;
export type CreateAcademyOutfitVariantMutationFn = Apollo.MutationFunction<CreateAcademyOutfitVariantMutation, CreateAcademyOutfitVariantMutationVariables>;

/**
 * __useCreateAcademyOutfitVariantMutation__
 *
 * To run a mutation, you first call `useCreateAcademyOutfitVariantMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateAcademyOutfitVariantMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createAcademyOutfitVariantMutation, { data, loading, error }] = useCreateAcademyOutfitVariantMutation({
 *   variables: {
 *      createAcademyOutfitVariantInput: // value for 'createAcademyOutfitVariantInput'
 *   },
 * });
 */
export function useCreateAcademyOutfitVariantMutation(baseOptions?: Apollo.MutationHookOptions<CreateAcademyOutfitVariantMutation, CreateAcademyOutfitVariantMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateAcademyOutfitVariantMutation, CreateAcademyOutfitVariantMutationVariables>(CreateAcademyOutfitVariantDocument, options);
      }
export type CreateAcademyOutfitVariantMutationHookResult = ReturnType<typeof useCreateAcademyOutfitVariantMutation>;
export type CreateAcademyOutfitVariantMutationResult = Apollo.MutationResult<CreateAcademyOutfitVariantMutation>;
export type CreateAcademyOutfitVariantMutationOptions = Apollo.BaseMutationOptions<CreateAcademyOutfitVariantMutation, CreateAcademyOutfitVariantMutationVariables>;
export const UpdateAcademyOutfitVariantDocument = gql`
    mutation updateAcademyOutfitVariant($updateAcademyOutfitVariantInput: UpdateAcademyOutfitVariantInput!) {
  updateAcademyOutfitVariant(
    updateAcademyOutfitVariantInput: $updateAcademyOutfitVariantInput
  ) {
    created_at
  }
}
    `;
export type UpdateAcademyOutfitVariantMutationFn = Apollo.MutationFunction<UpdateAcademyOutfitVariantMutation, UpdateAcademyOutfitVariantMutationVariables>;

/**
 * __useUpdateAcademyOutfitVariantMutation__
 *
 * To run a mutation, you first call `useUpdateAcademyOutfitVariantMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateAcademyOutfitVariantMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateAcademyOutfitVariantMutation, { data, loading, error }] = useUpdateAcademyOutfitVariantMutation({
 *   variables: {
 *      updateAcademyOutfitVariantInput: // value for 'updateAcademyOutfitVariantInput'
 *   },
 * });
 */
export function useUpdateAcademyOutfitVariantMutation(baseOptions?: Apollo.MutationHookOptions<UpdateAcademyOutfitVariantMutation, UpdateAcademyOutfitVariantMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateAcademyOutfitVariantMutation, UpdateAcademyOutfitVariantMutationVariables>(UpdateAcademyOutfitVariantDocument, options);
      }
export type UpdateAcademyOutfitVariantMutationHookResult = ReturnType<typeof useUpdateAcademyOutfitVariantMutation>;
export type UpdateAcademyOutfitVariantMutationResult = Apollo.MutationResult<UpdateAcademyOutfitVariantMutation>;
export type UpdateAcademyOutfitVariantMutationOptions = Apollo.BaseMutationOptions<UpdateAcademyOutfitVariantMutation, UpdateAcademyOutfitVariantMutationVariables>;
export const DeleteAcademyOutfitVariantDocument = gql`
    mutation deleteAcademyOutfitVariant($uniqueInput: UniqueInput!) {
  deleteAcademyOutfitVariant(uniqueInput: $uniqueInput) {
    created_at
  }
}
    `;
export type DeleteAcademyOutfitVariantMutationFn = Apollo.MutationFunction<DeleteAcademyOutfitVariantMutation, DeleteAcademyOutfitVariantMutationVariables>;

/**
 * __useDeleteAcademyOutfitVariantMutation__
 *
 * To run a mutation, you first call `useDeleteAcademyOutfitVariantMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteAcademyOutfitVariantMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteAcademyOutfitVariantMutation, { data, loading, error }] = useDeleteAcademyOutfitVariantMutation({
 *   variables: {
 *      uniqueInput: // value for 'uniqueInput'
 *   },
 * });
 */
export function useDeleteAcademyOutfitVariantMutation(baseOptions?: Apollo.MutationHookOptions<DeleteAcademyOutfitVariantMutation, DeleteAcademyOutfitVariantMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<DeleteAcademyOutfitVariantMutation, DeleteAcademyOutfitVariantMutationVariables>(DeleteAcademyOutfitVariantDocument, options);
      }
export type DeleteAcademyOutfitVariantMutationHookResult = ReturnType<typeof useDeleteAcademyOutfitVariantMutation>;
export type DeleteAcademyOutfitVariantMutationResult = Apollo.MutationResult<DeleteAcademyOutfitVariantMutation>;
export type DeleteAcademyOutfitVariantMutationOptions = Apollo.BaseMutationOptions<DeleteAcademyOutfitVariantMutation, DeleteAcademyOutfitVariantMutationVariables>;
export const SellOutfitToParticipantDocument = gql`
    mutation sellOutfitToParticipant($sellOutfitToParticipantInput: SellOutfitToParticipantInput!) {
  sellOutfitToParticipant(
    sellOutfitToParticipantInput: $sellOutfitToParticipantInput
  ) {
    receipt_link
  }
}
    `;
export type SellOutfitToParticipantMutationFn = Apollo.MutationFunction<SellOutfitToParticipantMutation, SellOutfitToParticipantMutationVariables>;

/**
 * __useSellOutfitToParticipantMutation__
 *
 * To run a mutation, you first call `useSellOutfitToParticipantMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSellOutfitToParticipantMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [sellOutfitToParticipantMutation, { data, loading, error }] = useSellOutfitToParticipantMutation({
 *   variables: {
 *      sellOutfitToParticipantInput: // value for 'sellOutfitToParticipantInput'
 *   },
 * });
 */
export function useSellOutfitToParticipantMutation(baseOptions?: Apollo.MutationHookOptions<SellOutfitToParticipantMutation, SellOutfitToParticipantMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<SellOutfitToParticipantMutation, SellOutfitToParticipantMutationVariables>(SellOutfitToParticipantDocument, options);
      }
export type SellOutfitToParticipantMutationHookResult = ReturnType<typeof useSellOutfitToParticipantMutation>;
export type SellOutfitToParticipantMutationResult = Apollo.MutationResult<SellOutfitToParticipantMutation>;
export type SellOutfitToParticipantMutationOptions = Apollo.BaseMutationOptions<SellOutfitToParticipantMutation, SellOutfitToParticipantMutationVariables>;
export const CreateAcademyParticipantDocument = gql`
    mutation createAcademyParticipant($createAcademyParticipantInput: CreateAcademyParticipantInput!) {
  createAcademyParticipant(
    createAcademyParticipantInput: $createAcademyParticipantInput
  ) {
    name
  }
}
    `;
export type CreateAcademyParticipantMutationFn = Apollo.MutationFunction<CreateAcademyParticipantMutation, CreateAcademyParticipantMutationVariables>;

/**
 * __useCreateAcademyParticipantMutation__
 *
 * To run a mutation, you first call `useCreateAcademyParticipantMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateAcademyParticipantMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createAcademyParticipantMutation, { data, loading, error }] = useCreateAcademyParticipantMutation({
 *   variables: {
 *      createAcademyParticipantInput: // value for 'createAcademyParticipantInput'
 *   },
 * });
 */
export function useCreateAcademyParticipantMutation(baseOptions?: Apollo.MutationHookOptions<CreateAcademyParticipantMutation, CreateAcademyParticipantMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateAcademyParticipantMutation, CreateAcademyParticipantMutationVariables>(CreateAcademyParticipantDocument, options);
      }
export type CreateAcademyParticipantMutationHookResult = ReturnType<typeof useCreateAcademyParticipantMutation>;
export type CreateAcademyParticipantMutationResult = Apollo.MutationResult<CreateAcademyParticipantMutation>;
export type CreateAcademyParticipantMutationOptions = Apollo.BaseMutationOptions<CreateAcademyParticipantMutation, CreateAcademyParticipantMutationVariables>;
export const GetParticipantsAttendanceDocument = gql`
    query GetParticipantsAttendance($academyEventAttendanceFindOptionsInput: AcademyEventAttendanceFindOptionsInput, $paginationInput: PaginationInput, $academyParticipantFindOptionsInput: AcademyParticipantFindOptionsInput) {
  academyParticipants(
    paginationInput: $paginationInput
    academyParticipantFindOptionsInput: $academyParticipantFindOptionsInput
  ) {
    data {
      last_name
      name
      academy_participant_id
      academy_guardian {
        first_name
        phone
        identifier
        last_name
      }
      attendance(
        AcademyEventAttendanceFindOptionsInput: $academyEventAttendanceFindOptionsInput
      ) {
        data {
          stadium_event_id
          presence_status
          note
        }
      }
    }
    pageInfo {
      pageCount
      totalCount
    }
  }
}
    `;

/**
 * __useGetParticipantsAttendanceQuery__
 *
 * To run a query within a React component, call `useGetParticipantsAttendanceQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetParticipantsAttendanceQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetParticipantsAttendanceQuery({
 *   variables: {
 *      academyEventAttendanceFindOptionsInput: // value for 'academyEventAttendanceFindOptionsInput'
 *      paginationInput: // value for 'paginationInput'
 *      academyParticipantFindOptionsInput: // value for 'academyParticipantFindOptionsInput'
 *   },
 * });
 */
export function useGetParticipantsAttendanceQuery(baseOptions?: Apollo.QueryHookOptions<GetParticipantsAttendanceQuery, GetParticipantsAttendanceQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetParticipantsAttendanceQuery, GetParticipantsAttendanceQueryVariables>(GetParticipantsAttendanceDocument, options);
      }
export function useGetParticipantsAttendanceLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetParticipantsAttendanceQuery, GetParticipantsAttendanceQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetParticipantsAttendanceQuery, GetParticipantsAttendanceQueryVariables>(GetParticipantsAttendanceDocument, options);
        }
export function useGetParticipantsAttendanceSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetParticipantsAttendanceQuery, GetParticipantsAttendanceQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetParticipantsAttendanceQuery, GetParticipantsAttendanceQueryVariables>(GetParticipantsAttendanceDocument, options);
        }
export type GetParticipantsAttendanceQueryHookResult = ReturnType<typeof useGetParticipantsAttendanceQuery>;
export type GetParticipantsAttendanceLazyQueryHookResult = ReturnType<typeof useGetParticipantsAttendanceLazyQuery>;
export type GetParticipantsAttendanceSuspenseQueryHookResult = ReturnType<typeof useGetParticipantsAttendanceSuspenseQuery>;
export type GetParticipantsAttendanceQueryResult = Apollo.QueryResult<GetParticipantsAttendanceQuery, GetParticipantsAttendanceQueryVariables>;
export const AcademyParticipantsDocument = gql`
    query academyParticipants($paginationInput: PaginationInput, $academyParticipantFindOptionsInput: AcademyParticipantFindOptionsInput) {
  academyParticipants(
    paginationInput: $paginationInput
    academyParticipantFindOptionsInput: $academyParticipantFindOptionsInput
  ) {
    data {
      name
      last_name
      special_price
      created_at
      status
      academy_guardian {
        first_name
        last_name
        phone
      }
      image {
        original_name
        url
      }
      academy_participant_id
      academy_guardian_id
      special_price_type
      academy_group_id
      birth_date
      gender
    }
    pageInfo {
      pageCount
      totalCount
    }
  }
}
    `;

/**
 * __useAcademyParticipantsQuery__
 *
 * To run a query within a React component, call `useAcademyParticipantsQuery` and pass it any options that fit your needs.
 * When your component renders, `useAcademyParticipantsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useAcademyParticipantsQuery({
 *   variables: {
 *      paginationInput: // value for 'paginationInput'
 *      academyParticipantFindOptionsInput: // value for 'academyParticipantFindOptionsInput'
 *   },
 * });
 */
export function useAcademyParticipantsQuery(baseOptions?: Apollo.QueryHookOptions<AcademyParticipantsQuery, AcademyParticipantsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<AcademyParticipantsQuery, AcademyParticipantsQueryVariables>(AcademyParticipantsDocument, options);
      }
export function useAcademyParticipantsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<AcademyParticipantsQuery, AcademyParticipantsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<AcademyParticipantsQuery, AcademyParticipantsQueryVariables>(AcademyParticipantsDocument, options);
        }
export function useAcademyParticipantsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<AcademyParticipantsQuery, AcademyParticipantsQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<AcademyParticipantsQuery, AcademyParticipantsQueryVariables>(AcademyParticipantsDocument, options);
        }
export type AcademyParticipantsQueryHookResult = ReturnType<typeof useAcademyParticipantsQuery>;
export type AcademyParticipantsLazyQueryHookResult = ReturnType<typeof useAcademyParticipantsLazyQuery>;
export type AcademyParticipantsSuspenseQueryHookResult = ReturnType<typeof useAcademyParticipantsSuspenseQuery>;
export type AcademyParticipantsQueryResult = Apollo.QueryResult<AcademyParticipantsQuery, AcademyParticipantsQueryVariables>;
export const DeleteAcademyParticipantDocument = gql`
    mutation deleteAcademyParticipant($uniqueInput: UniqueInput!) {
  deleteAcademyParticipant(uniqueInput: $uniqueInput) {
    name
  }
}
    `;
export type DeleteAcademyParticipantMutationFn = Apollo.MutationFunction<DeleteAcademyParticipantMutation, DeleteAcademyParticipantMutationVariables>;

/**
 * __useDeleteAcademyParticipantMutation__
 *
 * To run a mutation, you first call `useDeleteAcademyParticipantMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteAcademyParticipantMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteAcademyParticipantMutation, { data, loading, error }] = useDeleteAcademyParticipantMutation({
 *   variables: {
 *      uniqueInput: // value for 'uniqueInput'
 *   },
 * });
 */
export function useDeleteAcademyParticipantMutation(baseOptions?: Apollo.MutationHookOptions<DeleteAcademyParticipantMutation, DeleteAcademyParticipantMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<DeleteAcademyParticipantMutation, DeleteAcademyParticipantMutationVariables>(DeleteAcademyParticipantDocument, options);
      }
export type DeleteAcademyParticipantMutationHookResult = ReturnType<typeof useDeleteAcademyParticipantMutation>;
export type DeleteAcademyParticipantMutationResult = Apollo.MutationResult<DeleteAcademyParticipantMutation>;
export type DeleteAcademyParticipantMutationOptions = Apollo.BaseMutationOptions<DeleteAcademyParticipantMutation, DeleteAcademyParticipantMutationVariables>;
export const UpdateAcademyParticipantDocument = gql`
    mutation updateAcademyParticipant($updateAcademyParticipantInput: UpdateAcademyParticipantInput!) {
  updateAcademyParticipant(
    updateAcademyParticipantInput: $updateAcademyParticipantInput
  ) {
    name
  }
}
    `;
export type UpdateAcademyParticipantMutationFn = Apollo.MutationFunction<UpdateAcademyParticipantMutation, UpdateAcademyParticipantMutationVariables>;

/**
 * __useUpdateAcademyParticipantMutation__
 *
 * To run a mutation, you first call `useUpdateAcademyParticipantMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateAcademyParticipantMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateAcademyParticipantMutation, { data, loading, error }] = useUpdateAcademyParticipantMutation({
 *   variables: {
 *      updateAcademyParticipantInput: // value for 'updateAcademyParticipantInput'
 *   },
 * });
 */
export function useUpdateAcademyParticipantMutation(baseOptions?: Apollo.MutationHookOptions<UpdateAcademyParticipantMutation, UpdateAcademyParticipantMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateAcademyParticipantMutation, UpdateAcademyParticipantMutationVariables>(UpdateAcademyParticipantDocument, options);
      }
export type UpdateAcademyParticipantMutationHookResult = ReturnType<typeof useUpdateAcademyParticipantMutation>;
export type UpdateAcademyParticipantMutationResult = Apollo.MutationResult<UpdateAcademyParticipantMutation>;
export type UpdateAcademyParticipantMutationOptions = Apollo.BaseMutationOptions<UpdateAcademyParticipantMutation, UpdateAcademyParticipantMutationVariables>;
export const AcademyParticipantDocument = gql`
    query academyParticipant($uniqueInput: UniqueInput!, $paginationInput: PaginationInput, $academyInvoiceFindOptionsInput: AcademyInvoiceFindOptionsInput) {
  academyParticipant(uniqueInput: $uniqueInput) {
    name
    last_name
    academy_guardian {
      first_name
      last_name
      academy_guardian_id
    }
    status
    special_price
    special_price_type
    image {
      url
    }
    academy_group_id
    academy_guardian_id
    invoices(
      paginationInput: $paginationInput
      academyInvoiceFindOptionsInput: $academyInvoiceFindOptionsInput
    ) {
      data {
        year
        month
        amount_to_pay
        created_at
        is_delivered
        payment_status
        paid_amount
        to_pay_before
        academy_outfit_id
        academy_invoice_id
        type
        receipt_link
      }
      pageInfo {
        pageCount
        totalCount
      }
    }
  }
}
    `;

/**
 * __useAcademyParticipantQuery__
 *
 * To run a query within a React component, call `useAcademyParticipantQuery` and pass it any options that fit your needs.
 * When your component renders, `useAcademyParticipantQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useAcademyParticipantQuery({
 *   variables: {
 *      uniqueInput: // value for 'uniqueInput'
 *      paginationInput: // value for 'paginationInput'
 *      academyInvoiceFindOptionsInput: // value for 'academyInvoiceFindOptionsInput'
 *   },
 * });
 */
export function useAcademyParticipantQuery(baseOptions: Apollo.QueryHookOptions<AcademyParticipantQuery, AcademyParticipantQueryVariables> & ({ variables: AcademyParticipantQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<AcademyParticipantQuery, AcademyParticipantQueryVariables>(AcademyParticipantDocument, options);
      }
export function useAcademyParticipantLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<AcademyParticipantQuery, AcademyParticipantQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<AcademyParticipantQuery, AcademyParticipantQueryVariables>(AcademyParticipantDocument, options);
        }
export function useAcademyParticipantSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<AcademyParticipantQuery, AcademyParticipantQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<AcademyParticipantQuery, AcademyParticipantQueryVariables>(AcademyParticipantDocument, options);
        }
export type AcademyParticipantQueryHookResult = ReturnType<typeof useAcademyParticipantQuery>;
export type AcademyParticipantLazyQueryHookResult = ReturnType<typeof useAcademyParticipantLazyQuery>;
export type AcademyParticipantSuspenseQueryHookResult = ReturnType<typeof useAcademyParticipantSuspenseQuery>;
export type AcademyParticipantQueryResult = Apollo.QueryResult<AcademyParticipantQuery, AcademyParticipantQueryVariables>;
export const DetailsAcademyParticipantDocument = gql`
    query detailsAcademyParticipant($uniqueInput: UniqueInput!) {
  academyParticipant(uniqueInput: $uniqueInput) {
    academy_group_id
    academy_guardian_id
    birth_date
    gender
    image {
      url
    }
    last_name
    name
    note
    special_price
    special_price_type
    status
  }
}
    `;

/**
 * __useDetailsAcademyParticipantQuery__
 *
 * To run a query within a React component, call `useDetailsAcademyParticipantQuery` and pass it any options that fit your needs.
 * When your component renders, `useDetailsAcademyParticipantQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useDetailsAcademyParticipantQuery({
 *   variables: {
 *      uniqueInput: // value for 'uniqueInput'
 *   },
 * });
 */
export function useDetailsAcademyParticipantQuery(baseOptions: Apollo.QueryHookOptions<DetailsAcademyParticipantQuery, DetailsAcademyParticipantQueryVariables> & ({ variables: DetailsAcademyParticipantQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<DetailsAcademyParticipantQuery, DetailsAcademyParticipantQueryVariables>(DetailsAcademyParticipantDocument, options);
      }
export function useDetailsAcademyParticipantLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<DetailsAcademyParticipantQuery, DetailsAcademyParticipantQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<DetailsAcademyParticipantQuery, DetailsAcademyParticipantQueryVariables>(DetailsAcademyParticipantDocument, options);
        }
export function useDetailsAcademyParticipantSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<DetailsAcademyParticipantQuery, DetailsAcademyParticipantQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<DetailsAcademyParticipantQuery, DetailsAcademyParticipantQueryVariables>(DetailsAcademyParticipantDocument, options);
        }
export type DetailsAcademyParticipantQueryHookResult = ReturnType<typeof useDetailsAcademyParticipantQuery>;
export type DetailsAcademyParticipantLazyQueryHookResult = ReturnType<typeof useDetailsAcademyParticipantLazyQuery>;
export type DetailsAcademyParticipantSuspenseQueryHookResult = ReturnType<typeof useDetailsAcademyParticipantSuspenseQuery>;
export type DetailsAcademyParticipantQueryResult = Apollo.QueryResult<DetailsAcademyParticipantQuery, DetailsAcademyParticipantQueryVariables>;
export const ParticipantsNamesDocument = gql`
    query participantsNames($academyParticipantFindOptionsInput: AcademyParticipantFindOptionsInput) {
  academyParticipants(
    academyParticipantFindOptionsInput: $academyParticipantFindOptionsInput
  ) {
    data {
      name
      last_name
      academy_participant_id
    }
  }
}
    `;

/**
 * __useParticipantsNamesQuery__
 *
 * To run a query within a React component, call `useParticipantsNamesQuery` and pass it any options that fit your needs.
 * When your component renders, `useParticipantsNamesQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useParticipantsNamesQuery({
 *   variables: {
 *      academyParticipantFindOptionsInput: // value for 'academyParticipantFindOptionsInput'
 *   },
 * });
 */
export function useParticipantsNamesQuery(baseOptions?: Apollo.QueryHookOptions<ParticipantsNamesQuery, ParticipantsNamesQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<ParticipantsNamesQuery, ParticipantsNamesQueryVariables>(ParticipantsNamesDocument, options);
      }
export function useParticipantsNamesLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<ParticipantsNamesQuery, ParticipantsNamesQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<ParticipantsNamesQuery, ParticipantsNamesQueryVariables>(ParticipantsNamesDocument, options);
        }
export function useParticipantsNamesSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<ParticipantsNamesQuery, ParticipantsNamesQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<ParticipantsNamesQuery, ParticipantsNamesQueryVariables>(ParticipantsNamesDocument, options);
        }
export type ParticipantsNamesQueryHookResult = ReturnType<typeof useParticipantsNamesQuery>;
export type ParticipantsNamesLazyQueryHookResult = ReturnType<typeof useParticipantsNamesLazyQuery>;
export type ParticipantsNamesSuspenseQueryHookResult = ReturnType<typeof useParticipantsNamesSuspenseQuery>;
export type ParticipantsNamesQueryResult = Apollo.QueryResult<ParticipantsNamesQuery, ParticipantsNamesQueryVariables>;
export const GetAbsentParticipantsDocument = gql`
    query GetAbsentParticipants($paginationInput: PaginationInput, $academyParticipantFindOptionsInput: AcademyParticipantFindOptionsInput, $academyEventAttendanceFindOptionsInput: AcademyEventAttendanceFindOptionsInput) {
  academyParticipants(
    paginationInput: $paginationInput
    academyParticipantFindOptionsInput: $academyParticipantFindOptionsInput
  ) {
    data {
      academy_participant_id
      name
      last_name
      academy_guardian {
        first_name
        last_name
        phone
      }
      attendance(
        AcademyEventAttendanceFindOptionsInput: $academyEventAttendanceFindOptionsInput
      ) {
        pageInfo {
          totalCount
        }
      }
    }
    pageInfo {
      pageCount
      totalCount
    }
  }
}
    `;

/**
 * __useGetAbsentParticipantsQuery__
 *
 * To run a query within a React component, call `useGetAbsentParticipantsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetAbsentParticipantsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetAbsentParticipantsQuery({
 *   variables: {
 *      paginationInput: // value for 'paginationInput'
 *      academyParticipantFindOptionsInput: // value for 'academyParticipantFindOptionsInput'
 *      academyEventAttendanceFindOptionsInput: // value for 'academyEventAttendanceFindOptionsInput'
 *   },
 * });
 */
export function useGetAbsentParticipantsQuery(baseOptions?: Apollo.QueryHookOptions<GetAbsentParticipantsQuery, GetAbsentParticipantsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetAbsentParticipantsQuery, GetAbsentParticipantsQueryVariables>(GetAbsentParticipantsDocument, options);
      }
export function useGetAbsentParticipantsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetAbsentParticipantsQuery, GetAbsentParticipantsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetAbsentParticipantsQuery, GetAbsentParticipantsQueryVariables>(GetAbsentParticipantsDocument, options);
        }
export function useGetAbsentParticipantsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetAbsentParticipantsQuery, GetAbsentParticipantsQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetAbsentParticipantsQuery, GetAbsentParticipantsQueryVariables>(GetAbsentParticipantsDocument, options);
        }
export type GetAbsentParticipantsQueryHookResult = ReturnType<typeof useGetAbsentParticipantsQuery>;
export type GetAbsentParticipantsLazyQueryHookResult = ReturnType<typeof useGetAbsentParticipantsLazyQuery>;
export type GetAbsentParticipantsSuspenseQueryHookResult = ReturnType<typeof useGetAbsentParticipantsSuspenseQuery>;
export type GetAbsentParticipantsQueryResult = Apollo.QueryResult<GetAbsentParticipantsQuery, GetAbsentParticipantsQueryVariables>;
export const SignUpDocument = gql`
    mutation signUp($input: PlayerSignUpInput!) {
  playerSignUp(playerSignUpInput: $input) {
    next_step
    token
    refresh_token
    email
  }
}
    `;
export type SignUpMutationFn = Apollo.MutationFunction<SignUpMutation, SignUpMutationVariables>;

/**
 * __useSignUpMutation__
 *
 * To run a mutation, you first call `useSignUpMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSignUpMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [signUpMutation, { data, loading, error }] = useSignUpMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useSignUpMutation(baseOptions?: Apollo.MutationHookOptions<SignUpMutation, SignUpMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<SignUpMutation, SignUpMutationVariables>(SignUpDocument, options);
      }
export type SignUpMutationHookResult = ReturnType<typeof useSignUpMutation>;
export type SignUpMutationResult = Apollo.MutationResult<SignUpMutation>;
export type SignUpMutationOptions = Apollo.BaseMutationOptions<SignUpMutation, SignUpMutationVariables>;
export const ValidateOtpDocument = gql`
    mutation validateOtp($input: OtpValidationInput!) {
  validateOtp(otpValidationInput: $input) {
    next_step
    token
    refresh_token
    email
  }
}
    `;
export type ValidateOtpMutationFn = Apollo.MutationFunction<ValidateOtpMutation, ValidateOtpMutationVariables>;

/**
 * __useValidateOtpMutation__
 *
 * To run a mutation, you first call `useValidateOtpMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useValidateOtpMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [validateOtpMutation, { data, loading, error }] = useValidateOtpMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useValidateOtpMutation(baseOptions?: Apollo.MutationHookOptions<ValidateOtpMutation, ValidateOtpMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<ValidateOtpMutation, ValidateOtpMutationVariables>(ValidateOtpDocument, options);
      }
export type ValidateOtpMutationHookResult = ReturnType<typeof useValidateOtpMutation>;
export type ValidateOtpMutationResult = Apollo.MutationResult<ValidateOtpMutation>;
export type ValidateOtpMutationOptions = Apollo.BaseMutationOptions<ValidateOtpMutation, ValidateOtpMutationVariables>;
export const SignInEmailDocument = gql`
    mutation signInEmail($input: SignInEmailInput!) {
  signInEmail(signInEmailInput: $input) {
    next_step
    token
    refresh_token
    email
  }
}
    `;
export type SignInEmailMutationFn = Apollo.MutationFunction<SignInEmailMutation, SignInEmailMutationVariables>;

/**
 * __useSignInEmailMutation__
 *
 * To run a mutation, you first call `useSignInEmailMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSignInEmailMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [signInEmailMutation, { data, loading, error }] = useSignInEmailMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useSignInEmailMutation(baseOptions?: Apollo.MutationHookOptions<SignInEmailMutation, SignInEmailMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<SignInEmailMutation, SignInEmailMutationVariables>(SignInEmailDocument, options);
      }
export type SignInEmailMutationHookResult = ReturnType<typeof useSignInEmailMutation>;
export type SignInEmailMutationResult = Apollo.MutationResult<SignInEmailMutation>;
export type SignInEmailMutationOptions = Apollo.BaseMutationOptions<SignInEmailMutation, SignInEmailMutationVariables>;
export const SignInUserNameDocument = gql`
    mutation signInUserName($input: SignInUserNameInput!) {
  signInUserName(signInUserNameInput: $input) {
    next_step
    token
    refresh_token
    email
  }
}
    `;
export type SignInUserNameMutationFn = Apollo.MutationFunction<SignInUserNameMutation, SignInUserNameMutationVariables>;

/**
 * __useSignInUserNameMutation__
 *
 * To run a mutation, you first call `useSignInUserNameMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSignInUserNameMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [signInUserNameMutation, { data, loading, error }] = useSignInUserNameMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useSignInUserNameMutation(baseOptions?: Apollo.MutationHookOptions<SignInUserNameMutation, SignInUserNameMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<SignInUserNameMutation, SignInUserNameMutationVariables>(SignInUserNameDocument, options);
      }
export type SignInUserNameMutationHookResult = ReturnType<typeof useSignInUserNameMutation>;
export type SignInUserNameMutationResult = Apollo.MutationResult<SignInUserNameMutation>;
export type SignInUserNameMutationOptions = Apollo.BaseMutationOptions<SignInUserNameMutation, SignInUserNameMutationVariables>;
export const ReSendOtpDocument = gql`
    mutation reSendOtp {
  reSendOtp {
    next_step
    token
    refresh_token
    email
  }
}
    `;
export type ReSendOtpMutationFn = Apollo.MutationFunction<ReSendOtpMutation, ReSendOtpMutationVariables>;

/**
 * __useReSendOtpMutation__
 *
 * To run a mutation, you first call `useReSendOtpMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useReSendOtpMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [reSendOtpMutation, { data, loading, error }] = useReSendOtpMutation({
 *   variables: {
 *   },
 * });
 */
export function useReSendOtpMutation(baseOptions?: Apollo.MutationHookOptions<ReSendOtpMutation, ReSendOtpMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<ReSendOtpMutation, ReSendOtpMutationVariables>(ReSendOtpDocument, options);
      }
export type ReSendOtpMutationHookResult = ReturnType<typeof useReSendOtpMutation>;
export type ReSendOtpMutationResult = Apollo.MutationResult<ReSendOtpMutation>;
export type ReSendOtpMutationOptions = Apollo.BaseMutationOptions<ReSendOtpMutation, ReSendOtpMutationVariables>;
export const ForgotPasswordByEmailDocument = gql`
    mutation forgotPasswordByEmail($input: ForgotPasswordByEmailInput!) {
  forgotPasswordByEmail(forgotPasswordByEmailInput: $input) {
    next_step
    token
    refresh_token
    email
  }
}
    `;
export type ForgotPasswordByEmailMutationFn = Apollo.MutationFunction<ForgotPasswordByEmailMutation, ForgotPasswordByEmailMutationVariables>;

/**
 * __useForgotPasswordByEmailMutation__
 *
 * To run a mutation, you first call `useForgotPasswordByEmailMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useForgotPasswordByEmailMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [forgotPasswordByEmailMutation, { data, loading, error }] = useForgotPasswordByEmailMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useForgotPasswordByEmailMutation(baseOptions?: Apollo.MutationHookOptions<ForgotPasswordByEmailMutation, ForgotPasswordByEmailMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<ForgotPasswordByEmailMutation, ForgotPasswordByEmailMutationVariables>(ForgotPasswordByEmailDocument, options);
      }
export type ForgotPasswordByEmailMutationHookResult = ReturnType<typeof useForgotPasswordByEmailMutation>;
export type ForgotPasswordByEmailMutationResult = Apollo.MutationResult<ForgotPasswordByEmailMutation>;
export type ForgotPasswordByEmailMutationOptions = Apollo.BaseMutationOptions<ForgotPasswordByEmailMutation, ForgotPasswordByEmailMutationVariables>;
export const ForgotPasswordByUserNameDocument = gql`
    mutation forgotPasswordByUserName($input: ForgotPasswordByUserNameInput!) {
  forgotPasswordByUserName(forgotPasswordByUserNameInput: $input) {
    next_step
    token
    refresh_token
    email
  }
}
    `;
export type ForgotPasswordByUserNameMutationFn = Apollo.MutationFunction<ForgotPasswordByUserNameMutation, ForgotPasswordByUserNameMutationVariables>;

/**
 * __useForgotPasswordByUserNameMutation__
 *
 * To run a mutation, you first call `useForgotPasswordByUserNameMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useForgotPasswordByUserNameMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [forgotPasswordByUserNameMutation, { data, loading, error }] = useForgotPasswordByUserNameMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useForgotPasswordByUserNameMutation(baseOptions?: Apollo.MutationHookOptions<ForgotPasswordByUserNameMutation, ForgotPasswordByUserNameMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<ForgotPasswordByUserNameMutation, ForgotPasswordByUserNameMutationVariables>(ForgotPasswordByUserNameDocument, options);
      }
export type ForgotPasswordByUserNameMutationHookResult = ReturnType<typeof useForgotPasswordByUserNameMutation>;
export type ForgotPasswordByUserNameMutationResult = Apollo.MutationResult<ForgotPasswordByUserNameMutation>;
export type ForgotPasswordByUserNameMutationOptions = Apollo.BaseMutationOptions<ForgotPasswordByUserNameMutation, ForgotPasswordByUserNameMutationVariables>;
export const UpdatePasswordDocument = gql`
    mutation updatePassword($input: UpdatePasswordInput!) {
  updatePassword(updatePasswordInput: $input) {
    next_step
    token
    refresh_token
    email
  }
}
    `;
export type UpdatePasswordMutationFn = Apollo.MutationFunction<UpdatePasswordMutation, UpdatePasswordMutationVariables>;

/**
 * __useUpdatePasswordMutation__
 *
 * To run a mutation, you first call `useUpdatePasswordMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdatePasswordMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updatePasswordMutation, { data, loading, error }] = useUpdatePasswordMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useUpdatePasswordMutation(baseOptions?: Apollo.MutationHookOptions<UpdatePasswordMutation, UpdatePasswordMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdatePasswordMutation, UpdatePasswordMutationVariables>(UpdatePasswordDocument, options);
      }
export type UpdatePasswordMutationHookResult = ReturnType<typeof useUpdatePasswordMutation>;
export type UpdatePasswordMutationResult = Apollo.MutationResult<UpdatePasswordMutation>;
export type UpdatePasswordMutationOptions = Apollo.BaseMutationOptions<UpdatePasswordMutation, UpdatePasswordMutationVariables>;
export const ResendOtpDocument = gql`
    mutation resendOtp {
  reSendOtp {
    next_step
    token
    refresh_token
    email
  }
}
    `;
export type ResendOtpMutationFn = Apollo.MutationFunction<ResendOtpMutation, ResendOtpMutationVariables>;

/**
 * __useResendOtpMutation__
 *
 * To run a mutation, you first call `useResendOtpMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useResendOtpMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [resendOtpMutation, { data, loading, error }] = useResendOtpMutation({
 *   variables: {
 *   },
 * });
 */
export function useResendOtpMutation(baseOptions?: Apollo.MutationHookOptions<ResendOtpMutation, ResendOtpMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<ResendOtpMutation, ResendOtpMutationVariables>(ResendOtpDocument, options);
      }
export type ResendOtpMutationHookResult = ReturnType<typeof useResendOtpMutation>;
export type ResendOtpMutationResult = Apollo.MutationResult<ResendOtpMutation>;
export type ResendOtpMutationOptions = Apollo.BaseMutationOptions<ResendOtpMutation, ResendOtpMutationVariables>;
export const ResetPasswordDocument = gql`
    mutation resetPassword($input: ResetPasswordInput!) {
  resetPassword(resetPasswordInput: $input) {
    next_step
    token
    refresh_token
    email
  }
}
    `;
export type ResetPasswordMutationFn = Apollo.MutationFunction<ResetPasswordMutation, ResetPasswordMutationVariables>;

/**
 * __useResetPasswordMutation__
 *
 * To run a mutation, you first call `useResetPasswordMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useResetPasswordMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [resetPasswordMutation, { data, loading, error }] = useResetPasswordMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useResetPasswordMutation(baseOptions?: Apollo.MutationHookOptions<ResetPasswordMutation, ResetPasswordMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<ResetPasswordMutation, ResetPasswordMutationVariables>(ResetPasswordDocument, options);
      }
export type ResetPasswordMutationHookResult = ReturnType<typeof useResetPasswordMutation>;
export type ResetPasswordMutationResult = Apollo.MutationResult<ResetPasswordMutation>;
export type ResetPasswordMutationOptions = Apollo.BaseMutationOptions<ResetPasswordMutation, ResetPasswordMutationVariables>;
export const RefreshTokenDocument = gql`
    mutation refreshToken($input: RefreshTokenInput!) {
  refreshToken(refreshTokenInput: $input) {
    next_step
    token
    refresh_token
    email
  }
}
    `;
export type RefreshTokenMutationFn = Apollo.MutationFunction<RefreshTokenMutation, RefreshTokenMutationVariables>;

/**
 * __useRefreshTokenMutation__
 *
 * To run a mutation, you first call `useRefreshTokenMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useRefreshTokenMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [refreshTokenMutation, { data, loading, error }] = useRefreshTokenMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useRefreshTokenMutation(baseOptions?: Apollo.MutationHookOptions<RefreshTokenMutation, RefreshTokenMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<RefreshTokenMutation, RefreshTokenMutationVariables>(RefreshTokenDocument, options);
      }
export type RefreshTokenMutationHookResult = ReturnType<typeof useRefreshTokenMutation>;
export type RefreshTokenMutationResult = Apollo.MutationResult<RefreshTokenMutation>;
export type RefreshTokenMutationOptions = Apollo.BaseMutationOptions<RefreshTokenMutation, RefreshTokenMutationVariables>;
export const SignInGoogleDocument = gql`
    mutation SignInGoogle($signInGoogleInput: SignInGoogleInput!) {
  signInGoogle(signInGoogleInput: $signInGoogleInput) {
    email
    next_step
    refresh_token
    token
    __typename
  }
}
    `;
export type SignInGoogleMutationFn = Apollo.MutationFunction<SignInGoogleMutation, SignInGoogleMutationVariables>;

/**
 * __useSignInGoogleMutation__
 *
 * To run a mutation, you first call `useSignInGoogleMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSignInGoogleMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [signInGoogleMutation, { data, loading, error }] = useSignInGoogleMutation({
 *   variables: {
 *      signInGoogleInput: // value for 'signInGoogleInput'
 *   },
 * });
 */
export function useSignInGoogleMutation(baseOptions?: Apollo.MutationHookOptions<SignInGoogleMutation, SignInGoogleMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<SignInGoogleMutation, SignInGoogleMutationVariables>(SignInGoogleDocument, options);
      }
export type SignInGoogleMutationHookResult = ReturnType<typeof useSignInGoogleMutation>;
export type SignInGoogleMutationResult = Apollo.MutationResult<SignInGoogleMutation>;
export type SignInGoogleMutationOptions = Apollo.BaseMutationOptions<SignInGoogleMutation, SignInGoogleMutationVariables>;
export const GetBillDocument = gql`
    query getBill($uniqueInput: UniqueInput!, $transactionsPaginationInput: PaginationInput) {
  stadiumBill(uniqueInput: $uniqueInput) {
    amount_to_pay
    created_at
    month
    paid_amount
    stadium_bill_id
    payment_status
    employee {
      optional_name
      optional_last_name
      stadium_employment_id
    }
    to_pay_before
    transactions(paginationInput: $transactionsPaginationInput) {
      data {
        amount
        created_at
        payment_method
        stadium_transaction_id
        status
        issued_at
      }
      pageInfo {
        pageCount
        totalCount
      }
    }
  }
}
    `;

/**
 * __useGetBillQuery__
 *
 * To run a query within a React component, call `useGetBillQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetBillQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetBillQuery({
 *   variables: {
 *      uniqueInput: // value for 'uniqueInput'
 *      transactionsPaginationInput: // value for 'transactionsPaginationInput'
 *   },
 * });
 */
export function useGetBillQuery(baseOptions: Apollo.QueryHookOptions<GetBillQuery, GetBillQueryVariables> & ({ variables: GetBillQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetBillQuery, GetBillQueryVariables>(GetBillDocument, options);
      }
export function useGetBillLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetBillQuery, GetBillQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetBillQuery, GetBillQueryVariables>(GetBillDocument, options);
        }
export function useGetBillSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetBillQuery, GetBillQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetBillQuery, GetBillQueryVariables>(GetBillDocument, options);
        }
export type GetBillQueryHookResult = ReturnType<typeof useGetBillQuery>;
export type GetBillLazyQueryHookResult = ReturnType<typeof useGetBillLazyQuery>;
export type GetBillSuspenseQueryHookResult = ReturnType<typeof useGetBillSuspenseQuery>;
export type GetBillQueryResult = Apollo.QueryResult<GetBillQuery, GetBillQueryVariables>;
export const AddPaymentStadiumEmploymentDocument = gql`
    mutation addPaymentStadiumEmployment($addPaymentStadiumEmploymentInput: AddPaymentInput!) {
  addPaymentStadiumEmployment(
    addPaymentStadiumEmploymentInput: $addPaymentStadiumEmploymentInput
  ) {
    stadium_id
  }
}
    `;
export type AddPaymentStadiumEmploymentMutationFn = Apollo.MutationFunction<AddPaymentStadiumEmploymentMutation, AddPaymentStadiumEmploymentMutationVariables>;

/**
 * __useAddPaymentStadiumEmploymentMutation__
 *
 * To run a mutation, you first call `useAddPaymentStadiumEmploymentMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useAddPaymentStadiumEmploymentMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [addPaymentStadiumEmploymentMutation, { data, loading, error }] = useAddPaymentStadiumEmploymentMutation({
 *   variables: {
 *      addPaymentStadiumEmploymentInput: // value for 'addPaymentStadiumEmploymentInput'
 *   },
 * });
 */
export function useAddPaymentStadiumEmploymentMutation(baseOptions?: Apollo.MutationHookOptions<AddPaymentStadiumEmploymentMutation, AddPaymentStadiumEmploymentMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<AddPaymentStadiumEmploymentMutation, AddPaymentStadiumEmploymentMutationVariables>(AddPaymentStadiumEmploymentDocument, options);
      }
export type AddPaymentStadiumEmploymentMutationHookResult = ReturnType<typeof useAddPaymentStadiumEmploymentMutation>;
export type AddPaymentStadiumEmploymentMutationResult = Apollo.MutationResult<AddPaymentStadiumEmploymentMutation>;
export type AddPaymentStadiumEmploymentMutationOptions = Apollo.BaseMutationOptions<AddPaymentStadiumEmploymentMutation, AddPaymentStadiumEmploymentMutationVariables>;
export const GetBillsDocument = gql`
    query getBills($paginationInput: PaginationInput, $stadiumBillFindOptionsInput: StadiumBillFindOptionsInput) {
  stadiumBills(
    paginationInput: $paginationInput
    stadiumBillFindOptionsInput: $stadiumBillFindOptionsInput
  ) {
    data {
      amount_to_pay
      created_at
      month
      paid_amount
      stadium_bill_id
      payment_status
      to_pay_before
      employee {
        optional_name
        optional_last_name
      }
      type
    }
    pageInfo {
      pageCount
      totalCount
    }
  }
}
    `;

/**
 * __useGetBillsQuery__
 *
 * To run a query within a React component, call `useGetBillsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetBillsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetBillsQuery({
 *   variables: {
 *      paginationInput: // value for 'paginationInput'
 *      stadiumBillFindOptionsInput: // value for 'stadiumBillFindOptionsInput'
 *   },
 * });
 */
export function useGetBillsQuery(baseOptions?: Apollo.QueryHookOptions<GetBillsQuery, GetBillsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetBillsQuery, GetBillsQueryVariables>(GetBillsDocument, options);
      }
export function useGetBillsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetBillsQuery, GetBillsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetBillsQuery, GetBillsQueryVariables>(GetBillsDocument, options);
        }
export function useGetBillsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetBillsQuery, GetBillsQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetBillsQuery, GetBillsQueryVariables>(GetBillsDocument, options);
        }
export type GetBillsQueryHookResult = ReturnType<typeof useGetBillsQuery>;
export type GetBillsLazyQueryHookResult = ReturnType<typeof useGetBillsLazyQuery>;
export type GetBillsSuspenseQueryHookResult = ReturnType<typeof useGetBillsSuspenseQuery>;
export type GetBillsQueryResult = Apollo.QueryResult<GetBillsQuery, GetBillsQueryVariables>;
export const GetBillsByEmployeeDocument = gql`
    query getBillsByEmployee($paginationInput: PaginationInput, $ID: String!) {
  stadiumBills(
    paginationInput: $paginationInput
    stadiumBillFindOptionsInput: {filterOption: {field: stadium_employment_id, values: [$ID]}}
  ) {
    data {
      amount_to_pay
      created_at
      month
      year
      paid_amount
      stadium_bill_id
      payment_status
      to_pay_before
      type
    }
    pageInfo {
      pageCount
      totalCount
    }
  }
  stadiumEmployment(uniqueInput: {id: $ID}) {
    stadium_employment_id
    optional_phone_number
    optional_name
    optional_last_name
    optional_identifier
    salary
    stadium_role {
      name
    }
  }
}
    `;

/**
 * __useGetBillsByEmployeeQuery__
 *
 * To run a query within a React component, call `useGetBillsByEmployeeQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetBillsByEmployeeQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetBillsByEmployeeQuery({
 *   variables: {
 *      paginationInput: // value for 'paginationInput'
 *      ID: // value for 'ID'
 *   },
 * });
 */
export function useGetBillsByEmployeeQuery(baseOptions: Apollo.QueryHookOptions<GetBillsByEmployeeQuery, GetBillsByEmployeeQueryVariables> & ({ variables: GetBillsByEmployeeQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetBillsByEmployeeQuery, GetBillsByEmployeeQueryVariables>(GetBillsByEmployeeDocument, options);
      }
export function useGetBillsByEmployeeLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetBillsByEmployeeQuery, GetBillsByEmployeeQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetBillsByEmployeeQuery, GetBillsByEmployeeQueryVariables>(GetBillsByEmployeeDocument, options);
        }
export function useGetBillsByEmployeeSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetBillsByEmployeeQuery, GetBillsByEmployeeQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetBillsByEmployeeQuery, GetBillsByEmployeeQueryVariables>(GetBillsByEmployeeDocument, options);
        }
export type GetBillsByEmployeeQueryHookResult = ReturnType<typeof useGetBillsByEmployeeQuery>;
export type GetBillsByEmployeeLazyQueryHookResult = ReturnType<typeof useGetBillsByEmployeeLazyQuery>;
export type GetBillsByEmployeeSuspenseQueryHookResult = ReturnType<typeof useGetBillsByEmployeeSuspenseQuery>;
export type GetBillsByEmployeeQueryResult = Apollo.QueryResult<GetBillsByEmployeeQuery, GetBillsByEmployeeQueryVariables>;
export const CreateStadiumBillDocument = gql`
    mutation createStadiumBill($createStadiumBillInput: CreateStadiumBillInput!) {
  createStadiumBill(createStadiumBillInput: $createStadiumBillInput) {
    created_at
  }
}
    `;
export type CreateStadiumBillMutationFn = Apollo.MutationFunction<CreateStadiumBillMutation, CreateStadiumBillMutationVariables>;

/**
 * __useCreateStadiumBillMutation__
 *
 * To run a mutation, you first call `useCreateStadiumBillMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateStadiumBillMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createStadiumBillMutation, { data, loading, error }] = useCreateStadiumBillMutation({
 *   variables: {
 *      createStadiumBillInput: // value for 'createStadiumBillInput'
 *   },
 * });
 */
export function useCreateStadiumBillMutation(baseOptions?: Apollo.MutationHookOptions<CreateStadiumBillMutation, CreateStadiumBillMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateStadiumBillMutation, CreateStadiumBillMutationVariables>(CreateStadiumBillDocument, options);
      }
export type CreateStadiumBillMutationHookResult = ReturnType<typeof useCreateStadiumBillMutation>;
export type CreateStadiumBillMutationResult = Apollo.MutationResult<CreateStadiumBillMutation>;
export type CreateStadiumBillMutationOptions = Apollo.BaseMutationOptions<CreateStadiumBillMutation, CreateStadiumBillMutationVariables>;
export const UpdateStadiumBillDocument = gql`
    mutation updateStadiumBill($updateStadiumBillInput: UpdateStadiumBillInput!) {
  updateStadiumBill(updateStadiumBillInput: $updateStadiumBillInput) {
    created_at
  }
}
    `;
export type UpdateStadiumBillMutationFn = Apollo.MutationFunction<UpdateStadiumBillMutation, UpdateStadiumBillMutationVariables>;

/**
 * __useUpdateStadiumBillMutation__
 *
 * To run a mutation, you first call `useUpdateStadiumBillMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateStadiumBillMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateStadiumBillMutation, { data, loading, error }] = useUpdateStadiumBillMutation({
 *   variables: {
 *      updateStadiumBillInput: // value for 'updateStadiumBillInput'
 *   },
 * });
 */
export function useUpdateStadiumBillMutation(baseOptions?: Apollo.MutationHookOptions<UpdateStadiumBillMutation, UpdateStadiumBillMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateStadiumBillMutation, UpdateStadiumBillMutationVariables>(UpdateStadiumBillDocument, options);
      }
export type UpdateStadiumBillMutationHookResult = ReturnType<typeof useUpdateStadiumBillMutation>;
export type UpdateStadiumBillMutationResult = Apollo.MutationResult<UpdateStadiumBillMutation>;
export type UpdateStadiumBillMutationOptions = Apollo.BaseMutationOptions<UpdateStadiumBillMutation, UpdateStadiumBillMutationVariables>;
export const DeleteStadiumBillDocument = gql`
    mutation deleteStadiumBill($uniqueInput: UniqueInput!) {
  deleteStadiumBill(uniqueInput: $uniqueInput) {
    created_at
  }
}
    `;
export type DeleteStadiumBillMutationFn = Apollo.MutationFunction<DeleteStadiumBillMutation, DeleteStadiumBillMutationVariables>;

/**
 * __useDeleteStadiumBillMutation__
 *
 * To run a mutation, you first call `useDeleteStadiumBillMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteStadiumBillMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteStadiumBillMutation, { data, loading, error }] = useDeleteStadiumBillMutation({
 *   variables: {
 *      uniqueInput: // value for 'uniqueInput'
 *   },
 * });
 */
export function useDeleteStadiumBillMutation(baseOptions?: Apollo.MutationHookOptions<DeleteStadiumBillMutation, DeleteStadiumBillMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<DeleteStadiumBillMutation, DeleteStadiumBillMutationVariables>(DeleteStadiumBillDocument, options);
      }
export type DeleteStadiumBillMutationHookResult = ReturnType<typeof useDeleteStadiumBillMutation>;
export type DeleteStadiumBillMutationResult = Apollo.MutationResult<DeleteStadiumBillMutation>;
export type DeleteStadiumBillMutationOptions = Apollo.BaseMutationOptions<DeleteStadiumBillMutation, DeleteStadiumBillMutationVariables>;
export const CoachesDocument = gql`
    query coaches($paginationInput: PaginationInput, $stadiumEmploymentFindOptionsInput: StadiumEmploymentFindOptionsInput) {
  coaches(
    paginationInput: $paginationInput
    stadiumEmploymentFindOptionsInput: $stadiumEmploymentFindOptionsInput
  ) {
    data {
      created_at
      employee {
        first_name
        last_name
        email {
          email_value
        }
      }
      stadium_role_id
      stadium_employment_id
      optional_last_name
      optional_name
      optional_identifier
      user_id
      salary
      optional_email
      optional_phone_number
      stadium_role {
        name
      }
    }
    pageInfo {
      pageCount
      totalCount
    }
  }
}
    `;

/**
 * __useCoachesQuery__
 *
 * To run a query within a React component, call `useCoachesQuery` and pass it any options that fit your needs.
 * When your component renders, `useCoachesQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useCoachesQuery({
 *   variables: {
 *      paginationInput: // value for 'paginationInput'
 *      stadiumEmploymentFindOptionsInput: // value for 'stadiumEmploymentFindOptionsInput'
 *   },
 * });
 */
export function useCoachesQuery(baseOptions?: Apollo.QueryHookOptions<CoachesQuery, CoachesQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<CoachesQuery, CoachesQueryVariables>(CoachesDocument, options);
      }
export function useCoachesLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<CoachesQuery, CoachesQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<CoachesQuery, CoachesQueryVariables>(CoachesDocument, options);
        }
export function useCoachesSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<CoachesQuery, CoachesQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<CoachesQuery, CoachesQueryVariables>(CoachesDocument, options);
        }
export type CoachesQueryHookResult = ReturnType<typeof useCoachesQuery>;
export type CoachesLazyQueryHookResult = ReturnType<typeof useCoachesLazyQuery>;
export type CoachesSuspenseQueryHookResult = ReturnType<typeof useCoachesSuspenseQuery>;
export type CoachesQueryResult = Apollo.QueryResult<CoachesQuery, CoachesQueryVariables>;
export const CreateCoachDocument = gql`
    mutation CreateCoach($createStadiumEmploymentInput: CreateStadiumEmploymentInput!) {
  createCoach(createStadiumEmploymentInput: $createStadiumEmploymentInput) {
    created_at
  }
}
    `;
export type CreateCoachMutationFn = Apollo.MutationFunction<CreateCoachMutation, CreateCoachMutationVariables>;

/**
 * __useCreateCoachMutation__
 *
 * To run a mutation, you first call `useCreateCoachMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateCoachMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createCoachMutation, { data, loading, error }] = useCreateCoachMutation({
 *   variables: {
 *      createStadiumEmploymentInput: // value for 'createStadiumEmploymentInput'
 *   },
 * });
 */
export function useCreateCoachMutation(baseOptions?: Apollo.MutationHookOptions<CreateCoachMutation, CreateCoachMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateCoachMutation, CreateCoachMutationVariables>(CreateCoachDocument, options);
      }
export type CreateCoachMutationHookResult = ReturnType<typeof useCreateCoachMutation>;
export type CreateCoachMutationResult = Apollo.MutationResult<CreateCoachMutation>;
export type CreateCoachMutationOptions = Apollo.BaseMutationOptions<CreateCoachMutation, CreateCoachMutationVariables>;
export const UpdateCoachDocument = gql`
    mutation updateCoach($updateStadiumEmploymentInput: UpdateStadiumEmploymentInput!) {
  updateCoach(updateStadiumEmploymentInput: $updateStadiumEmploymentInput) {
    created_at
  }
}
    `;
export type UpdateCoachMutationFn = Apollo.MutationFunction<UpdateCoachMutation, UpdateCoachMutationVariables>;

/**
 * __useUpdateCoachMutation__
 *
 * To run a mutation, you first call `useUpdateCoachMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateCoachMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateCoachMutation, { data, loading, error }] = useUpdateCoachMutation({
 *   variables: {
 *      updateStadiumEmploymentInput: // value for 'updateStadiumEmploymentInput'
 *   },
 * });
 */
export function useUpdateCoachMutation(baseOptions?: Apollo.MutationHookOptions<UpdateCoachMutation, UpdateCoachMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateCoachMutation, UpdateCoachMutationVariables>(UpdateCoachDocument, options);
      }
export type UpdateCoachMutationHookResult = ReturnType<typeof useUpdateCoachMutation>;
export type UpdateCoachMutationResult = Apollo.MutationResult<UpdateCoachMutation>;
export type UpdateCoachMutationOptions = Apollo.BaseMutationOptions<UpdateCoachMutation, UpdateCoachMutationVariables>;
export const CreateStadiumEmploymentDocument = gql`
    mutation createStadiumEmployment($createStadiumEmploymentInput: CreateStadiumEmploymentInput!) {
  createStadiumEmployment(
    createStadiumEmploymentInput: $createStadiumEmploymentInput
  ) {
    created_at
  }
}
    `;
export type CreateStadiumEmploymentMutationFn = Apollo.MutationFunction<CreateStadiumEmploymentMutation, CreateStadiumEmploymentMutationVariables>;

/**
 * __useCreateStadiumEmploymentMutation__
 *
 * To run a mutation, you first call `useCreateStadiumEmploymentMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateStadiumEmploymentMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createStadiumEmploymentMutation, { data, loading, error }] = useCreateStadiumEmploymentMutation({
 *   variables: {
 *      createStadiumEmploymentInput: // value for 'createStadiumEmploymentInput'
 *   },
 * });
 */
export function useCreateStadiumEmploymentMutation(baseOptions?: Apollo.MutationHookOptions<CreateStadiumEmploymentMutation, CreateStadiumEmploymentMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateStadiumEmploymentMutation, CreateStadiumEmploymentMutationVariables>(CreateStadiumEmploymentDocument, options);
      }
export type CreateStadiumEmploymentMutationHookResult = ReturnType<typeof useCreateStadiumEmploymentMutation>;
export type CreateStadiumEmploymentMutationResult = Apollo.MutationResult<CreateStadiumEmploymentMutation>;
export type CreateStadiumEmploymentMutationOptions = Apollo.BaseMutationOptions<CreateStadiumEmploymentMutation, CreateStadiumEmploymentMutationVariables>;
export const GetEmployeeDocument = gql`
    query getEmployee($uniqueInput: UniqueInput!) {
  stadiumEmployment(uniqueInput: $uniqueInput) {
    bills {
      pageInfo {
        pageCount
        totalCount
      }
      data {
        month
        paid_amount
        payment_status
        to_pay_before
        stadium_bill_id
        amount_to_pay
      }
    }
  }
}
    `;

/**
 * __useGetEmployeeQuery__
 *
 * To run a query within a React component, call `useGetEmployeeQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetEmployeeQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetEmployeeQuery({
 *   variables: {
 *      uniqueInput: // value for 'uniqueInput'
 *   },
 * });
 */
export function useGetEmployeeQuery(baseOptions: Apollo.QueryHookOptions<GetEmployeeQuery, GetEmployeeQueryVariables> & ({ variables: GetEmployeeQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetEmployeeQuery, GetEmployeeQueryVariables>(GetEmployeeDocument, options);
      }
export function useGetEmployeeLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetEmployeeQuery, GetEmployeeQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetEmployeeQuery, GetEmployeeQueryVariables>(GetEmployeeDocument, options);
        }
export function useGetEmployeeSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetEmployeeQuery, GetEmployeeQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetEmployeeQuery, GetEmployeeQueryVariables>(GetEmployeeDocument, options);
        }
export type GetEmployeeQueryHookResult = ReturnType<typeof useGetEmployeeQuery>;
export type GetEmployeeLazyQueryHookResult = ReturnType<typeof useGetEmployeeLazyQuery>;
export type GetEmployeeSuspenseQueryHookResult = ReturnType<typeof useGetEmployeeSuspenseQuery>;
export type GetEmployeeQueryResult = Apollo.QueryResult<GetEmployeeQuery, GetEmployeeQueryVariables>;
export const StadiumEmploymentsDocument = gql`
    query stadiumEmployments($paginationInput: PaginationInput, $stadiumEmploymentFindOptionsInput: StadiumEmploymentFindOptionsInput) {
  stadiumEmployments(
    paginationInput: $paginationInput
    stadiumEmploymentFindOptionsInput: $stadiumEmploymentFindOptionsInput
  ) {
    data {
      created_at
      employee {
        email {
          email_value
        }
      }
      stadium_role_id
      stadium_employment_id
      optional_last_name
      optional_name
      optional_identifier
      user_id
      salary
      optional_email
      optional_phone_number
      stadium_role {
        name
      }
    }
    pageInfo {
      pageCount
      totalCount
    }
  }
}
    `;

/**
 * __useStadiumEmploymentsQuery__
 *
 * To run a query within a React component, call `useStadiumEmploymentsQuery` and pass it any options that fit your needs.
 * When your component renders, `useStadiumEmploymentsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useStadiumEmploymentsQuery({
 *   variables: {
 *      paginationInput: // value for 'paginationInput'
 *      stadiumEmploymentFindOptionsInput: // value for 'stadiumEmploymentFindOptionsInput'
 *   },
 * });
 */
export function useStadiumEmploymentsQuery(baseOptions?: Apollo.QueryHookOptions<StadiumEmploymentsQuery, StadiumEmploymentsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<StadiumEmploymentsQuery, StadiumEmploymentsQueryVariables>(StadiumEmploymentsDocument, options);
      }
export function useStadiumEmploymentsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<StadiumEmploymentsQuery, StadiumEmploymentsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<StadiumEmploymentsQuery, StadiumEmploymentsQueryVariables>(StadiumEmploymentsDocument, options);
        }
export function useStadiumEmploymentsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<StadiumEmploymentsQuery, StadiumEmploymentsQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<StadiumEmploymentsQuery, StadiumEmploymentsQueryVariables>(StadiumEmploymentsDocument, options);
        }
export type StadiumEmploymentsQueryHookResult = ReturnType<typeof useStadiumEmploymentsQuery>;
export type StadiumEmploymentsLazyQueryHookResult = ReturnType<typeof useStadiumEmploymentsLazyQuery>;
export type StadiumEmploymentsSuspenseQueryHookResult = ReturnType<typeof useStadiumEmploymentsSuspenseQuery>;
export type StadiumEmploymentsQueryResult = Apollo.QueryResult<StadiumEmploymentsQuery, StadiumEmploymentsQueryVariables>;
export const DeleteStadiumEmploymentDocument = gql`
    mutation deleteStadiumEmployment($uniqueInput: UniqueInput!) {
  deleteStadiumEmployment(uniqueInput: $uniqueInput) {
    user_id
  }
}
    `;
export type DeleteStadiumEmploymentMutationFn = Apollo.MutationFunction<DeleteStadiumEmploymentMutation, DeleteStadiumEmploymentMutationVariables>;

/**
 * __useDeleteStadiumEmploymentMutation__
 *
 * To run a mutation, you first call `useDeleteStadiumEmploymentMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteStadiumEmploymentMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteStadiumEmploymentMutation, { data, loading, error }] = useDeleteStadiumEmploymentMutation({
 *   variables: {
 *      uniqueInput: // value for 'uniqueInput'
 *   },
 * });
 */
export function useDeleteStadiumEmploymentMutation(baseOptions?: Apollo.MutationHookOptions<DeleteStadiumEmploymentMutation, DeleteStadiumEmploymentMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<DeleteStadiumEmploymentMutation, DeleteStadiumEmploymentMutationVariables>(DeleteStadiumEmploymentDocument, options);
      }
export type DeleteStadiumEmploymentMutationHookResult = ReturnType<typeof useDeleteStadiumEmploymentMutation>;
export type DeleteStadiumEmploymentMutationResult = Apollo.MutationResult<DeleteStadiumEmploymentMutation>;
export type DeleteStadiumEmploymentMutationOptions = Apollo.BaseMutationOptions<DeleteStadiumEmploymentMutation, DeleteStadiumEmploymentMutationVariables>;
export const UpdateStadiumEmploymentDocument = gql`
    mutation updateStadiumEmployment($updateStadiumEmploymentInput: UpdateStadiumEmploymentInput!) {
  updateStadiumEmployment(
    updateStadiumEmploymentInput: $updateStadiumEmploymentInput
  ) {
    updated_at
  }
}
    `;
export type UpdateStadiumEmploymentMutationFn = Apollo.MutationFunction<UpdateStadiumEmploymentMutation, UpdateStadiumEmploymentMutationVariables>;

/**
 * __useUpdateStadiumEmploymentMutation__
 *
 * To run a mutation, you first call `useUpdateStadiumEmploymentMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateStadiumEmploymentMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateStadiumEmploymentMutation, { data, loading, error }] = useUpdateStadiumEmploymentMutation({
 *   variables: {
 *      updateStadiumEmploymentInput: // value for 'updateStadiumEmploymentInput'
 *   },
 * });
 */
export function useUpdateStadiumEmploymentMutation(baseOptions?: Apollo.MutationHookOptions<UpdateStadiumEmploymentMutation, UpdateStadiumEmploymentMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateStadiumEmploymentMutation, UpdateStadiumEmploymentMutationVariables>(UpdateStadiumEmploymentDocument, options);
      }
export type UpdateStadiumEmploymentMutationHookResult = ReturnType<typeof useUpdateStadiumEmploymentMutation>;
export type UpdateStadiumEmploymentMutationResult = Apollo.MutationResult<UpdateStadiumEmploymentMutation>;
export type UpdateStadiumEmploymentMutationOptions = Apollo.BaseMutationOptions<UpdateStadiumEmploymentMutation, UpdateStadiumEmploymentMutationVariables>;
export const StadiumEmploymentDocument = gql`
    query stadiumEmployment($uniqueInput: UniqueInput!) {
  stadiumEmployment(uniqueInput: $uniqueInput) {
    employee {
      first_name
      last_name
      is_admin
      email {
        email_value
      }
      phoneNumber {
        phone_number_value
      }
    }
    stadium_role {
      stadium_role_id
    }
  }
}
    `;

/**
 * __useStadiumEmploymentQuery__
 *
 * To run a query within a React component, call `useStadiumEmploymentQuery` and pass it any options that fit your needs.
 * When your component renders, `useStadiumEmploymentQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useStadiumEmploymentQuery({
 *   variables: {
 *      uniqueInput: // value for 'uniqueInput'
 *   },
 * });
 */
export function useStadiumEmploymentQuery(baseOptions: Apollo.QueryHookOptions<StadiumEmploymentQuery, StadiumEmploymentQueryVariables> & ({ variables: StadiumEmploymentQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<StadiumEmploymentQuery, StadiumEmploymentQueryVariables>(StadiumEmploymentDocument, options);
      }
export function useStadiumEmploymentLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<StadiumEmploymentQuery, StadiumEmploymentQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<StadiumEmploymentQuery, StadiumEmploymentQueryVariables>(StadiumEmploymentDocument, options);
        }
export function useStadiumEmploymentSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<StadiumEmploymentQuery, StadiumEmploymentQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<StadiumEmploymentQuery, StadiumEmploymentQueryVariables>(StadiumEmploymentDocument, options);
        }
export type StadiumEmploymentQueryHookResult = ReturnType<typeof useStadiumEmploymentQuery>;
export type StadiumEmploymentLazyQueryHookResult = ReturnType<typeof useStadiumEmploymentLazyQuery>;
export type StadiumEmploymentSuspenseQueryHookResult = ReturnType<typeof useStadiumEmploymentSuspenseQuery>;
export type StadiumEmploymentQueryResult = Apollo.QueryResult<StadiumEmploymentQuery, StadiumEmploymentQueryVariables>;
export const GetMyMatchReservationDocument = gql`
    query getMyMatchReservation($paginationInput: PaginationInput, $stadiumEventFindOptionsInput: StadiumEventFindOptionsInput) {
  currentStadiumMatchReservations(
    paginationInput: $paginationInput
    stadiumEventFindOptionsInput: $stadiumEventFindOptionsInput
  ) {
    data {
      stadium_event_id
      stadium_event_type
      name
      status
      approval_status
      start_date_time
      end_date_time
      created_for {
        first_name
        last_name
        email {
          email_value
        }
        profile_image {
          url
        }
      }
    }
    pageInfo {
      pageCount
      totalCount
    }
  }
}
    `;

/**
 * __useGetMyMatchReservationQuery__
 *
 * To run a query within a React component, call `useGetMyMatchReservationQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetMyMatchReservationQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetMyMatchReservationQuery({
 *   variables: {
 *      paginationInput: // value for 'paginationInput'
 *      stadiumEventFindOptionsInput: // value for 'stadiumEventFindOptionsInput'
 *   },
 * });
 */
export function useGetMyMatchReservationQuery(baseOptions?: Apollo.QueryHookOptions<GetMyMatchReservationQuery, GetMyMatchReservationQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetMyMatchReservationQuery, GetMyMatchReservationQueryVariables>(GetMyMatchReservationDocument, options);
      }
export function useGetMyMatchReservationLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetMyMatchReservationQuery, GetMyMatchReservationQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetMyMatchReservationQuery, GetMyMatchReservationQueryVariables>(GetMyMatchReservationDocument, options);
        }
export function useGetMyMatchReservationSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetMyMatchReservationQuery, GetMyMatchReservationQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetMyMatchReservationQuery, GetMyMatchReservationQueryVariables>(GetMyMatchReservationDocument, options);
        }
export type GetMyMatchReservationQueryHookResult = ReturnType<typeof useGetMyMatchReservationQuery>;
export type GetMyMatchReservationLazyQueryHookResult = ReturnType<typeof useGetMyMatchReservationLazyQuery>;
export type GetMyMatchReservationSuspenseQueryHookResult = ReturnType<typeof useGetMyMatchReservationSuspenseQuery>;
export type GetMyMatchReservationQueryResult = Apollo.QueryResult<GetMyMatchReservationQuery, GetMyMatchReservationQueryVariables>;
export const GetCurrentStadiumEventsDocument = gql`
    query getCurrentStadiumEvents($stadiumEventFindOptionsInput: StadiumEventFindOptionsInput) {
  currentStadiumEvents(
    stadiumEventFindOptionsInput: $stadiumEventFindOptionsInput
  ) {
    data {
      name
      extended_end_date_time
      start_date_time
      approval_status
      stadium_event_id
      description
      amount_to_pay
      paid_amount
      coach {
        optional_last_name
        optional_name
      }
      academy_group {
        name
      }
      created_for {
        user_name
        email {
          email_value
        }
      }
    }
  }
}
    `;

/**
 * __useGetCurrentStadiumEventsQuery__
 *
 * To run a query within a React component, call `useGetCurrentStadiumEventsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetCurrentStadiumEventsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetCurrentStadiumEventsQuery({
 *   variables: {
 *      stadiumEventFindOptionsInput: // value for 'stadiumEventFindOptionsInput'
 *   },
 * });
 */
export function useGetCurrentStadiumEventsQuery(baseOptions?: Apollo.QueryHookOptions<GetCurrentStadiumEventsQuery, GetCurrentStadiumEventsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetCurrentStadiumEventsQuery, GetCurrentStadiumEventsQueryVariables>(GetCurrentStadiumEventsDocument, options);
      }
export function useGetCurrentStadiumEventsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetCurrentStadiumEventsQuery, GetCurrentStadiumEventsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetCurrentStadiumEventsQuery, GetCurrentStadiumEventsQueryVariables>(GetCurrentStadiumEventsDocument, options);
        }
export function useGetCurrentStadiumEventsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetCurrentStadiumEventsQuery, GetCurrentStadiumEventsQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetCurrentStadiumEventsQuery, GetCurrentStadiumEventsQueryVariables>(GetCurrentStadiumEventsDocument, options);
        }
export type GetCurrentStadiumEventsQueryHookResult = ReturnType<typeof useGetCurrentStadiumEventsQuery>;
export type GetCurrentStadiumEventsLazyQueryHookResult = ReturnType<typeof useGetCurrentStadiumEventsLazyQuery>;
export type GetCurrentStadiumEventsSuspenseQueryHookResult = ReturnType<typeof useGetCurrentStadiumEventsSuspenseQuery>;
export type GetCurrentStadiumEventsQueryResult = Apollo.QueryResult<GetCurrentStadiumEventsQuery, GetCurrentStadiumEventsQueryVariables>;
export const CreateStadiumEventDocument = gql`
    mutation createStadiumEvent($input: CreateStadiumEventInput!) {
  createStadiumEvent(createStadiumEventInput: $input) {
    created_at
  }
}
    `;
export type CreateStadiumEventMutationFn = Apollo.MutationFunction<CreateStadiumEventMutation, CreateStadiumEventMutationVariables>;

/**
 * __useCreateStadiumEventMutation__
 *
 * To run a mutation, you first call `useCreateStadiumEventMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateStadiumEventMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createStadiumEventMutation, { data, loading, error }] = useCreateStadiumEventMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useCreateStadiumEventMutation(baseOptions?: Apollo.MutationHookOptions<CreateStadiumEventMutation, CreateStadiumEventMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateStadiumEventMutation, CreateStadiumEventMutationVariables>(CreateStadiumEventDocument, options);
      }
export type CreateStadiumEventMutationHookResult = ReturnType<typeof useCreateStadiumEventMutation>;
export type CreateStadiumEventMutationResult = Apollo.MutationResult<CreateStadiumEventMutation>;
export type CreateStadiumEventMutationOptions = Apollo.BaseMutationOptions<CreateStadiumEventMutation, CreateStadiumEventMutationVariables>;
export const CreateStadiumEventWithGroupDocument = gql`
    mutation CreateStadiumEventWithGroup($input: CreateStadiumEventWithGroupInput!) {
  createStadiumEventWithGroup(createStadiumEventWithGroupInput: $input) {
    paid_amount
  }
}
    `;
export type CreateStadiumEventWithGroupMutationFn = Apollo.MutationFunction<CreateStadiumEventWithGroupMutation, CreateStadiumEventWithGroupMutationVariables>;

/**
 * __useCreateStadiumEventWithGroupMutation__
 *
 * To run a mutation, you first call `useCreateStadiumEventWithGroupMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateStadiumEventWithGroupMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createStadiumEventWithGroupMutation, { data, loading, error }] = useCreateStadiumEventWithGroupMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useCreateStadiumEventWithGroupMutation(baseOptions?: Apollo.MutationHookOptions<CreateStadiumEventWithGroupMutation, CreateStadiumEventWithGroupMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateStadiumEventWithGroupMutation, CreateStadiumEventWithGroupMutationVariables>(CreateStadiumEventWithGroupDocument, options);
      }
export type CreateStadiumEventWithGroupMutationHookResult = ReturnType<typeof useCreateStadiumEventWithGroupMutation>;
export type CreateStadiumEventWithGroupMutationResult = Apollo.MutationResult<CreateStadiumEventWithGroupMutation>;
export type CreateStadiumEventWithGroupMutationOptions = Apollo.BaseMutationOptions<CreateStadiumEventWithGroupMutation, CreateStadiumEventWithGroupMutationVariables>;
export const GetStadiumEventGroupsDocument = gql`
    query getStadiumEventGroups($stadiumEventGroupFindOptionsInput: StadiumEventGroupFindOptionsInput, $paginationInput: PaginationInput) {
  stadiumEventGroups(
    stadiumEventGroupFindOptionsInput: $stadiumEventGroupFindOptionsInput
    paginationInput: $paginationInput
  ) {
    data {
      title
      paid_amount
      amount_to_pay
      amount_to_pay_without_discount
      created_at
      stadium_event_group_id
      amount_to_pay
      amount_to_pay_without_discount
      completed_events_count
      type
      status
    }
    pageInfo {
      pageCount
      totalCount
    }
  }
}
    `;

/**
 * __useGetStadiumEventGroupsQuery__
 *
 * To run a query within a React component, call `useGetStadiumEventGroupsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetStadiumEventGroupsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetStadiumEventGroupsQuery({
 *   variables: {
 *      stadiumEventGroupFindOptionsInput: // value for 'stadiumEventGroupFindOptionsInput'
 *      paginationInput: // value for 'paginationInput'
 *   },
 * });
 */
export function useGetStadiumEventGroupsQuery(baseOptions?: Apollo.QueryHookOptions<GetStadiumEventGroupsQuery, GetStadiumEventGroupsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetStadiumEventGroupsQuery, GetStadiumEventGroupsQueryVariables>(GetStadiumEventGroupsDocument, options);
      }
export function useGetStadiumEventGroupsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetStadiumEventGroupsQuery, GetStadiumEventGroupsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetStadiumEventGroupsQuery, GetStadiumEventGroupsQueryVariables>(GetStadiumEventGroupsDocument, options);
        }
export function useGetStadiumEventGroupsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetStadiumEventGroupsQuery, GetStadiumEventGroupsQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetStadiumEventGroupsQuery, GetStadiumEventGroupsQueryVariables>(GetStadiumEventGroupsDocument, options);
        }
export type GetStadiumEventGroupsQueryHookResult = ReturnType<typeof useGetStadiumEventGroupsQuery>;
export type GetStadiumEventGroupsLazyQueryHookResult = ReturnType<typeof useGetStadiumEventGroupsLazyQuery>;
export type GetStadiumEventGroupsSuspenseQueryHookResult = ReturnType<typeof useGetStadiumEventGroupsSuspenseQuery>;
export type GetStadiumEventGroupsQueryResult = Apollo.QueryResult<GetStadiumEventGroupsQuery, GetStadiumEventGroupsQueryVariables>;
export const AddPaymentEventGroupDocument = gql`
    mutation AddPaymentEventGroup($addPaymentStadiumEventGroupInput: AddPaymentInput!) {
  addManualPaymentToEventGroup(
    addPaymentStadiumEventGroupInput: $addPaymentStadiumEventGroupInput
  ) {
    stadium_event_group_id
  }
}
    `;
export type AddPaymentEventGroupMutationFn = Apollo.MutationFunction<AddPaymentEventGroupMutation, AddPaymentEventGroupMutationVariables>;

/**
 * __useAddPaymentEventGroupMutation__
 *
 * To run a mutation, you first call `useAddPaymentEventGroupMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useAddPaymentEventGroupMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [addPaymentEventGroupMutation, { data, loading, error }] = useAddPaymentEventGroupMutation({
 *   variables: {
 *      addPaymentStadiumEventGroupInput: // value for 'addPaymentStadiumEventGroupInput'
 *   },
 * });
 */
export function useAddPaymentEventGroupMutation(baseOptions?: Apollo.MutationHookOptions<AddPaymentEventGroupMutation, AddPaymentEventGroupMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<AddPaymentEventGroupMutation, AddPaymentEventGroupMutationVariables>(AddPaymentEventGroupDocument, options);
      }
export type AddPaymentEventGroupMutationHookResult = ReturnType<typeof useAddPaymentEventGroupMutation>;
export type AddPaymentEventGroupMutationResult = Apollo.MutationResult<AddPaymentEventGroupMutation>;
export type AddPaymentEventGroupMutationOptions = Apollo.BaseMutationOptions<AddPaymentEventGroupMutation, AddPaymentEventGroupMutationVariables>;
export const GetStadiumEventGroupDocument = gql`
    query getStadiumEventGroup($uniqueInput: UniqueInput!, $paginationInput: PaginationInput, $transactionsPaginationInput2: PaginationInput) {
  stadiumEventGroup(uniqueInput: $uniqueInput) {
    stadium_events(
      paginationInput: $paginationInput
      stadiumEventFindOptionsInput: {sortOption: {field: start_date_time, order: asc}}
    ) {
      data {
        turf {
          name
        }
        name
        order_in_group
        end_date_time
        start_date_time
        stadium_event_id
        status
        approval_status
      }
      pageInfo {
        pageCount
        totalCount
      }
    }
    title
    amount_to_pay
    completed_events_count
    status
    amount_to_pay_without_discount
    client_optional_name
    paid_amount
    created_at
    client_optional_phone
    transactions(paginationInput: $transactionsPaginationInput2) {
      data {
        amount
        created_at
        payment_method
        stadium_transaction_id
        status
        issued_at
      }
      pageInfo {
        pageCount
        totalCount
      }
    }
  }
}
    `;

/**
 * __useGetStadiumEventGroupQuery__
 *
 * To run a query within a React component, call `useGetStadiumEventGroupQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetStadiumEventGroupQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetStadiumEventGroupQuery({
 *   variables: {
 *      uniqueInput: // value for 'uniqueInput'
 *      paginationInput: // value for 'paginationInput'
 *      transactionsPaginationInput2: // value for 'transactionsPaginationInput2'
 *   },
 * });
 */
export function useGetStadiumEventGroupQuery(baseOptions: Apollo.QueryHookOptions<GetStadiumEventGroupQuery, GetStadiumEventGroupQueryVariables> & ({ variables: GetStadiumEventGroupQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetStadiumEventGroupQuery, GetStadiumEventGroupQueryVariables>(GetStadiumEventGroupDocument, options);
      }
export function useGetStadiumEventGroupLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetStadiumEventGroupQuery, GetStadiumEventGroupQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetStadiumEventGroupQuery, GetStadiumEventGroupQueryVariables>(GetStadiumEventGroupDocument, options);
        }
export function useGetStadiumEventGroupSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetStadiumEventGroupQuery, GetStadiumEventGroupQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetStadiumEventGroupQuery, GetStadiumEventGroupQueryVariables>(GetStadiumEventGroupDocument, options);
        }
export type GetStadiumEventGroupQueryHookResult = ReturnType<typeof useGetStadiumEventGroupQuery>;
export type GetStadiumEventGroupLazyQueryHookResult = ReturnType<typeof useGetStadiumEventGroupLazyQuery>;
export type GetStadiumEventGroupSuspenseQueryHookResult = ReturnType<typeof useGetStadiumEventGroupSuspenseQuery>;
export type GetStadiumEventGroupQueryResult = Apollo.QueryResult<GetStadiumEventGroupQuery, GetStadiumEventGroupQueryVariables>;
export const GetMyEventsDocument = gql`
    query getMyEvents($paginationInput: PaginationInput, $stadiumEventFindOptionsInput: StadiumEventFindOptionsInput) {
  currentStadiumEvents(
    paginationInput: $paginationInput
    stadiumEventFindOptionsInput: $stadiumEventFindOptionsInput
  ) {
    data {
      updated_at
      amount_to_pay
      approval_status
      client_optional_name
      client_optional_phone
      created_at
      end_date_time
      start_date_time
      stadium_event_id
      name
      stadium_event_type
      paid_amount
      created_for {
        first_name
        last_name
      }
      stadium_event_group {
        client_optional_name
        client_optional_phone
      }
      status
    }
    pageInfo {
      pageCount
      totalCount
    }
  }
}
    `;

/**
 * __useGetMyEventsQuery__
 *
 * To run a query within a React component, call `useGetMyEventsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetMyEventsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetMyEventsQuery({
 *   variables: {
 *      paginationInput: // value for 'paginationInput'
 *      stadiumEventFindOptionsInput: // value for 'stadiumEventFindOptionsInput'
 *   },
 * });
 */
export function useGetMyEventsQuery(baseOptions?: Apollo.QueryHookOptions<GetMyEventsQuery, GetMyEventsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetMyEventsQuery, GetMyEventsQueryVariables>(GetMyEventsDocument, options);
      }
export function useGetMyEventsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetMyEventsQuery, GetMyEventsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetMyEventsQuery, GetMyEventsQueryVariables>(GetMyEventsDocument, options);
        }
export function useGetMyEventsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetMyEventsQuery, GetMyEventsQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetMyEventsQuery, GetMyEventsQueryVariables>(GetMyEventsDocument, options);
        }
export type GetMyEventsQueryHookResult = ReturnType<typeof useGetMyEventsQuery>;
export type GetMyEventsLazyQueryHookResult = ReturnType<typeof useGetMyEventsLazyQuery>;
export type GetMyEventsSuspenseQueryHookResult = ReturnType<typeof useGetMyEventsSuspenseQuery>;
export type GetMyEventsQueryResult = Apollo.QueryResult<GetMyEventsQuery, GetMyEventsQueryVariables>;
export const MyStadiumEventDocument = gql`
    query myStadiumEvent($uniqueInput: UniqueInput!, $paginationInput: PaginationInput, $academyEventAttendanceFindOptionsInput: AcademyEventAttendanceFindOptionsInput) {
  myStadiumEvent(uniqueInput: $uniqueInput) {
    created_at
    created_by_id
    stadium_event_id
    stadium_id
    stadium_event_type
    name
    client_optional_name
    client_optional_phone
    description
    status
    approval_status
    start_date_time
    end_date_time
    extended_end_date_time
    amount_to_pay
    amount_to_pay_without_discount
    transactions(paginationInput: {}, StadiumTransactionFindOptionsInput: {}) {
      data {
        payment_method
        amount
        created_at
        status
        stadium_transaction_id
        issued_at
      }
      pageInfo {
        pageCount
        totalCount
      }
    }
    coach {
      employee {
        first_name
        last_name
      }
      optional_name
    }
    attendance(
      paginationInput: $paginationInput
      AcademyEventAttendanceFindOptionsInput: $academyEventAttendanceFindOptionsInput
    ) {
      data {
        presence_status
        note
        academy_participant {
          name
          last_name
          image {
            url
          }
          status
          academy_participant_id
        }
        academy_event_attendance_id
      }
      pageInfo {
        pageCount
        totalCount
      }
    }
    paid_amount
    turf {
      turf_id
    }
  }
}
    `;

/**
 * __useMyStadiumEventQuery__
 *
 * To run a query within a React component, call `useMyStadiumEventQuery` and pass it any options that fit your needs.
 * When your component renders, `useMyStadiumEventQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useMyStadiumEventQuery({
 *   variables: {
 *      uniqueInput: // value for 'uniqueInput'
 *      paginationInput: // value for 'paginationInput'
 *      academyEventAttendanceFindOptionsInput: // value for 'academyEventAttendanceFindOptionsInput'
 *   },
 * });
 */
export function useMyStadiumEventQuery(baseOptions: Apollo.QueryHookOptions<MyStadiumEventQuery, MyStadiumEventQueryVariables> & ({ variables: MyStadiumEventQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<MyStadiumEventQuery, MyStadiumEventQueryVariables>(MyStadiumEventDocument, options);
      }
export function useMyStadiumEventLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<MyStadiumEventQuery, MyStadiumEventQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<MyStadiumEventQuery, MyStadiumEventQueryVariables>(MyStadiumEventDocument, options);
        }
export function useMyStadiumEventSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<MyStadiumEventQuery, MyStadiumEventQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<MyStadiumEventQuery, MyStadiumEventQueryVariables>(MyStadiumEventDocument, options);
        }
export type MyStadiumEventQueryHookResult = ReturnType<typeof useMyStadiumEventQuery>;
export type MyStadiumEventLazyQueryHookResult = ReturnType<typeof useMyStadiumEventLazyQuery>;
export type MyStadiumEventSuspenseQueryHookResult = ReturnType<typeof useMyStadiumEventSuspenseQuery>;
export type MyStadiumEventQueryResult = Apollo.QueryResult<MyStadiumEventQuery, MyStadiumEventQueryVariables>;
export const UpdateStadiumEventStatusDocument = gql`
    mutation UpdateStadiumEventStatus($updateStadiumEventStatusInput: UpdateStadiumEventStatusInput!) {
  updateStadiumEventStatus(
    updateStadiumEventStatusInput: $updateStadiumEventStatusInput
  ) {
    created_at
  }
}
    `;
export type UpdateStadiumEventStatusMutationFn = Apollo.MutationFunction<UpdateStadiumEventStatusMutation, UpdateStadiumEventStatusMutationVariables>;

/**
 * __useUpdateStadiumEventStatusMutation__
 *
 * To run a mutation, you first call `useUpdateStadiumEventStatusMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateStadiumEventStatusMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateStadiumEventStatusMutation, { data, loading, error }] = useUpdateStadiumEventStatusMutation({
 *   variables: {
 *      updateStadiumEventStatusInput: // value for 'updateStadiumEventStatusInput'
 *   },
 * });
 */
export function useUpdateStadiumEventStatusMutation(baseOptions?: Apollo.MutationHookOptions<UpdateStadiumEventStatusMutation, UpdateStadiumEventStatusMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateStadiumEventStatusMutation, UpdateStadiumEventStatusMutationVariables>(UpdateStadiumEventStatusDocument, options);
      }
export type UpdateStadiumEventStatusMutationHookResult = ReturnType<typeof useUpdateStadiumEventStatusMutation>;
export type UpdateStadiumEventStatusMutationResult = Apollo.MutationResult<UpdateStadiumEventStatusMutation>;
export type UpdateStadiumEventStatusMutationOptions = Apollo.BaseMutationOptions<UpdateStadiumEventStatusMutation, UpdateStadiumEventStatusMutationVariables>;
export const UpdateStadiumEventDocument = gql`
    mutation UpdateStadiumEvent($updateStadiumEventInput: UpdateStadiumEventInput!) {
  updateStadiumEvent(updateStadiumEventInput: $updateStadiumEventInput) {
    created_at
  }
}
    `;
export type UpdateStadiumEventMutationFn = Apollo.MutationFunction<UpdateStadiumEventMutation, UpdateStadiumEventMutationVariables>;

/**
 * __useUpdateStadiumEventMutation__
 *
 * To run a mutation, you first call `useUpdateStadiumEventMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateStadiumEventMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateStadiumEventMutation, { data, loading, error }] = useUpdateStadiumEventMutation({
 *   variables: {
 *      updateStadiumEventInput: // value for 'updateStadiumEventInput'
 *   },
 * });
 */
export function useUpdateStadiumEventMutation(baseOptions?: Apollo.MutationHookOptions<UpdateStadiumEventMutation, UpdateStadiumEventMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateStadiumEventMutation, UpdateStadiumEventMutationVariables>(UpdateStadiumEventDocument, options);
      }
export type UpdateStadiumEventMutationHookResult = ReturnType<typeof useUpdateStadiumEventMutation>;
export type UpdateStadiumEventMutationResult = Apollo.MutationResult<UpdateStadiumEventMutation>;
export type UpdateStadiumEventMutationOptions = Apollo.BaseMutationOptions<UpdateStadiumEventMutation, UpdateStadiumEventMutationVariables>;
export const CancelStadiumEventGroupDocument = gql`
    mutation CancelStadiumEventGroup($uniqueInput: UniqueInput!) {
  cancelStadiumEventGroup(uniqueInput: $uniqueInput) {
    updated_at
  }
}
    `;
export type CancelStadiumEventGroupMutationFn = Apollo.MutationFunction<CancelStadiumEventGroupMutation, CancelStadiumEventGroupMutationVariables>;

/**
 * __useCancelStadiumEventGroupMutation__
 *
 * To run a mutation, you first call `useCancelStadiumEventGroupMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCancelStadiumEventGroupMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [cancelStadiumEventGroupMutation, { data, loading, error }] = useCancelStadiumEventGroupMutation({
 *   variables: {
 *      uniqueInput: // value for 'uniqueInput'
 *   },
 * });
 */
export function useCancelStadiumEventGroupMutation(baseOptions?: Apollo.MutationHookOptions<CancelStadiumEventGroupMutation, CancelStadiumEventGroupMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CancelStadiumEventGroupMutation, CancelStadiumEventGroupMutationVariables>(CancelStadiumEventGroupDocument, options);
      }
export type CancelStadiumEventGroupMutationHookResult = ReturnType<typeof useCancelStadiumEventGroupMutation>;
export type CancelStadiumEventGroupMutationResult = Apollo.MutationResult<CancelStadiumEventGroupMutation>;
export type CancelStadiumEventGroupMutationOptions = Apollo.BaseMutationOptions<CancelStadiumEventGroupMutation, CancelStadiumEventGroupMutationVariables>;
export const DeleteStadiumEventGroupDocument = gql`
    mutation deleteStadiumEventGroup($uniqueInput: UniqueInput!) {
  deleteStadiumEventGroup(uniqueInput: $uniqueInput) {
    created_at
  }
}
    `;
export type DeleteStadiumEventGroupMutationFn = Apollo.MutationFunction<DeleteStadiumEventGroupMutation, DeleteStadiumEventGroupMutationVariables>;

/**
 * __useDeleteStadiumEventGroupMutation__
 *
 * To run a mutation, you first call `useDeleteStadiumEventGroupMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteStadiumEventGroupMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteStadiumEventGroupMutation, { data, loading, error }] = useDeleteStadiumEventGroupMutation({
 *   variables: {
 *      uniqueInput: // value for 'uniqueInput'
 *   },
 * });
 */
export function useDeleteStadiumEventGroupMutation(baseOptions?: Apollo.MutationHookOptions<DeleteStadiumEventGroupMutation, DeleteStadiumEventGroupMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<DeleteStadiumEventGroupMutation, DeleteStadiumEventGroupMutationVariables>(DeleteStadiumEventGroupDocument, options);
      }
export type DeleteStadiumEventGroupMutationHookResult = ReturnType<typeof useDeleteStadiumEventGroupMutation>;
export type DeleteStadiumEventGroupMutationResult = Apollo.MutationResult<DeleteStadiumEventGroupMutation>;
export type DeleteStadiumEventGroupMutationOptions = Apollo.BaseMutationOptions<DeleteStadiumEventGroupMutation, DeleteStadiumEventGroupMutationVariables>;
export const DeleteStadiumEventDocument = gql`
    mutation deleteStadiumEvent($uniqueInput: UniqueInput!) {
  deleteStadiumEvent(uniqueInput: $uniqueInput) {
    created_at
  }
}
    `;
export type DeleteStadiumEventMutationFn = Apollo.MutationFunction<DeleteStadiumEventMutation, DeleteStadiumEventMutationVariables>;

/**
 * __useDeleteStadiumEventMutation__
 *
 * To run a mutation, you first call `useDeleteStadiumEventMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteStadiumEventMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteStadiumEventMutation, { data, loading, error }] = useDeleteStadiumEventMutation({
 *   variables: {
 *      uniqueInput: // value for 'uniqueInput'
 *   },
 * });
 */
export function useDeleteStadiumEventMutation(baseOptions?: Apollo.MutationHookOptions<DeleteStadiumEventMutation, DeleteStadiumEventMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<DeleteStadiumEventMutation, DeleteStadiumEventMutationVariables>(DeleteStadiumEventDocument, options);
      }
export type DeleteStadiumEventMutationHookResult = ReturnType<typeof useDeleteStadiumEventMutation>;
export type DeleteStadiumEventMutationResult = Apollo.MutationResult<DeleteStadiumEventMutation>;
export type DeleteStadiumEventMutationOptions = Apollo.BaseMutationOptions<DeleteStadiumEventMutation, DeleteStadiumEventMutationVariables>;
export const AddTokenDocument = gql`
    mutation AddToken($addTokenInput: AddTokenInput!) {
  addToken(addTokenInput: $addTokenInput) {
    device_id
    device_token
  }
}
    `;
export type AddTokenMutationFn = Apollo.MutationFunction<AddTokenMutation, AddTokenMutationVariables>;

/**
 * __useAddTokenMutation__
 *
 * To run a mutation, you first call `useAddTokenMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useAddTokenMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [addTokenMutation, { data, loading, error }] = useAddTokenMutation({
 *   variables: {
 *      addTokenInput: // value for 'addTokenInput'
 *   },
 * });
 */
export function useAddTokenMutation(baseOptions?: Apollo.MutationHookOptions<AddTokenMutation, AddTokenMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<AddTokenMutation, AddTokenMutationVariables>(AddTokenDocument, options);
      }
export type AddTokenMutationHookResult = ReturnType<typeof useAddTokenMutation>;
export type AddTokenMutationResult = Apollo.MutationResult<AddTokenMutation>;
export type AddTokenMutationOptions = Apollo.BaseMutationOptions<AddTokenMutation, AddTokenMutationVariables>;
export const CreateAcademyGuardianDocument = gql`
    mutation createAcademyGuardian($createAcademyGuardianInput: CreateAcademyGuardianInput!) {
  createAcademyGuardian(createAcademyGuardianInput: $createAcademyGuardianInput) {
    first_name
    last_name
    academy_guardian_id
  }
}
    `;
export type CreateAcademyGuardianMutationFn = Apollo.MutationFunction<CreateAcademyGuardianMutation, CreateAcademyGuardianMutationVariables>;

/**
 * __useCreateAcademyGuardianMutation__
 *
 * To run a mutation, you first call `useCreateAcademyGuardianMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateAcademyGuardianMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createAcademyGuardianMutation, { data, loading, error }] = useCreateAcademyGuardianMutation({
 *   variables: {
 *      createAcademyGuardianInput: // value for 'createAcademyGuardianInput'
 *   },
 * });
 */
export function useCreateAcademyGuardianMutation(baseOptions?: Apollo.MutationHookOptions<CreateAcademyGuardianMutation, CreateAcademyGuardianMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateAcademyGuardianMutation, CreateAcademyGuardianMutationVariables>(CreateAcademyGuardianDocument, options);
      }
export type CreateAcademyGuardianMutationHookResult = ReturnType<typeof useCreateAcademyGuardianMutation>;
export type CreateAcademyGuardianMutationResult = Apollo.MutationResult<CreateAcademyGuardianMutation>;
export type CreateAcademyGuardianMutationOptions = Apollo.BaseMutationOptions<CreateAcademyGuardianMutation, CreateAcademyGuardianMutationVariables>;
export const AcademyGuardiansDocument = gql`
    query academyGuardians($academyGuardianFindOptionsInput: AcademyGuardianFindOptionsInput, $paginationInput: PaginationInput) {
  academyGuardians(
    academyGuardianFindOptionsInput: $academyGuardianFindOptionsInput
    paginationInput: $paginationInput
  ) {
    data {
      academy_guardian_id
      created_at
      first_name
      last_name
      phone
      second_phone
      email
      job
      note
      identifier
    }
    pageInfo {
      pageCount
      totalCount
    }
  }
}
    `;

/**
 * __useAcademyGuardiansQuery__
 *
 * To run a query within a React component, call `useAcademyGuardiansQuery` and pass it any options that fit your needs.
 * When your component renders, `useAcademyGuardiansQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useAcademyGuardiansQuery({
 *   variables: {
 *      academyGuardianFindOptionsInput: // value for 'academyGuardianFindOptionsInput'
 *      paginationInput: // value for 'paginationInput'
 *   },
 * });
 */
export function useAcademyGuardiansQuery(baseOptions?: Apollo.QueryHookOptions<AcademyGuardiansQuery, AcademyGuardiansQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<AcademyGuardiansQuery, AcademyGuardiansQueryVariables>(AcademyGuardiansDocument, options);
      }
export function useAcademyGuardiansLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<AcademyGuardiansQuery, AcademyGuardiansQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<AcademyGuardiansQuery, AcademyGuardiansQueryVariables>(AcademyGuardiansDocument, options);
        }
export function useAcademyGuardiansSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<AcademyGuardiansQuery, AcademyGuardiansQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<AcademyGuardiansQuery, AcademyGuardiansQueryVariables>(AcademyGuardiansDocument, options);
        }
export type AcademyGuardiansQueryHookResult = ReturnType<typeof useAcademyGuardiansQuery>;
export type AcademyGuardiansLazyQueryHookResult = ReturnType<typeof useAcademyGuardiansLazyQuery>;
export type AcademyGuardiansSuspenseQueryHookResult = ReturnType<typeof useAcademyGuardiansSuspenseQuery>;
export type AcademyGuardiansQueryResult = Apollo.QueryResult<AcademyGuardiansQuery, AcademyGuardiansQueryVariables>;
export const UpdateAcademyGuardianDocument = gql`
    mutation updateAcademyGuardian($updateAcademyGuardianInput: UpdateAcademyGuardianInput!) {
  updateAcademyGuardian(updateAcademyGuardianInput: $updateAcademyGuardianInput) {
    first_name
    last_name
  }
}
    `;
export type UpdateAcademyGuardianMutationFn = Apollo.MutationFunction<UpdateAcademyGuardianMutation, UpdateAcademyGuardianMutationVariables>;

/**
 * __useUpdateAcademyGuardianMutation__
 *
 * To run a mutation, you first call `useUpdateAcademyGuardianMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateAcademyGuardianMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateAcademyGuardianMutation, { data, loading, error }] = useUpdateAcademyGuardianMutation({
 *   variables: {
 *      updateAcademyGuardianInput: // value for 'updateAcademyGuardianInput'
 *   },
 * });
 */
export function useUpdateAcademyGuardianMutation(baseOptions?: Apollo.MutationHookOptions<UpdateAcademyGuardianMutation, UpdateAcademyGuardianMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateAcademyGuardianMutation, UpdateAcademyGuardianMutationVariables>(UpdateAcademyGuardianDocument, options);
      }
export type UpdateAcademyGuardianMutationHookResult = ReturnType<typeof useUpdateAcademyGuardianMutation>;
export type UpdateAcademyGuardianMutationResult = Apollo.MutationResult<UpdateAcademyGuardianMutation>;
export type UpdateAcademyGuardianMutationOptions = Apollo.BaseMutationOptions<UpdateAcademyGuardianMutation, UpdateAcademyGuardianMutationVariables>;
export const DeleteAcademyGuardianDocument = gql`
    mutation deleteAcademyGuardian($uniqueInput: UniqueInput!) {
  deleteAcademyGuardian(uniqueInput: $uniqueInput) {
    first_name
    last_name
  }
}
    `;
export type DeleteAcademyGuardianMutationFn = Apollo.MutationFunction<DeleteAcademyGuardianMutation, DeleteAcademyGuardianMutationVariables>;

/**
 * __useDeleteAcademyGuardianMutation__
 *
 * To run a mutation, you first call `useDeleteAcademyGuardianMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteAcademyGuardianMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteAcademyGuardianMutation, { data, loading, error }] = useDeleteAcademyGuardianMutation({
 *   variables: {
 *      uniqueInput: // value for 'uniqueInput'
 *   },
 * });
 */
export function useDeleteAcademyGuardianMutation(baseOptions?: Apollo.MutationHookOptions<DeleteAcademyGuardianMutation, DeleteAcademyGuardianMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<DeleteAcademyGuardianMutation, DeleteAcademyGuardianMutationVariables>(DeleteAcademyGuardianDocument, options);
      }
export type DeleteAcademyGuardianMutationHookResult = ReturnType<typeof useDeleteAcademyGuardianMutation>;
export type DeleteAcademyGuardianMutationResult = Apollo.MutationResult<DeleteAcademyGuardianMutation>;
export type DeleteAcademyGuardianMutationOptions = Apollo.BaseMutationOptions<DeleteAcademyGuardianMutation, DeleteAcademyGuardianMutationVariables>;
export const AcademyGuardianDocument = gql`
    query AcademyGuardian($uniqueInput: UniqueInput!, $paginationInput: PaginationInput) {
  academyGuardian(uniqueInput: $uniqueInput) {
    email
    first_name
    last_name
    participants {
      data {
        academy_participant_id
        name
        last_name
        image {
          url
        }
        status
        special_price
        academy_group {
          academy_group_id
          color
          name
        }
        created_at
      }
      pageInfo {
        pageCount
        totalCount
      }
    }
    identifier
    job
    phone
    second_phone
    note
    invoices(paginationInput: $paginationInput) {
      data {
        academy_invoice_id
        paid_amount
        amount_to_pay
        year
        month
        is_delivered
        payment_status
        created_at
        academy_participant {
          name
        }
      }
      pageInfo {
        pageCount
        totalCount
      }
    }
  }
}
    `;

/**
 * __useAcademyGuardianQuery__
 *
 * To run a query within a React component, call `useAcademyGuardianQuery` and pass it any options that fit your needs.
 * When your component renders, `useAcademyGuardianQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useAcademyGuardianQuery({
 *   variables: {
 *      uniqueInput: // value for 'uniqueInput'
 *      paginationInput: // value for 'paginationInput'
 *   },
 * });
 */
export function useAcademyGuardianQuery(baseOptions: Apollo.QueryHookOptions<AcademyGuardianQuery, AcademyGuardianQueryVariables> & ({ variables: AcademyGuardianQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<AcademyGuardianQuery, AcademyGuardianQueryVariables>(AcademyGuardianDocument, options);
      }
export function useAcademyGuardianLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<AcademyGuardianQuery, AcademyGuardianQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<AcademyGuardianQuery, AcademyGuardianQueryVariables>(AcademyGuardianDocument, options);
        }
export function useAcademyGuardianSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<AcademyGuardianQuery, AcademyGuardianQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<AcademyGuardianQuery, AcademyGuardianQueryVariables>(AcademyGuardianDocument, options);
        }
export type AcademyGuardianQueryHookResult = ReturnType<typeof useAcademyGuardianQuery>;
export type AcademyGuardianLazyQueryHookResult = ReturnType<typeof useAcademyGuardianLazyQuery>;
export type AcademyGuardianSuspenseQueryHookResult = ReturnType<typeof useAcademyGuardianSuspenseQuery>;
export type AcademyGuardianQueryResult = Apollo.QueryResult<AcademyGuardianQuery, AcademyGuardianQueryVariables>;
export const DetailsGuadianDocument = gql`
    query detailsGuadian($uniqueInput: UniqueInput!) {
  academyGuardian(uniqueInput: $uniqueInput) {
    email
    first_name
    last_name
    phone
    second_phone
    job
    note
    academy_guardian_id
    identifier
  }
}
    `;

/**
 * __useDetailsGuadianQuery__
 *
 * To run a query within a React component, call `useDetailsGuadianQuery` and pass it any options that fit your needs.
 * When your component renders, `useDetailsGuadianQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useDetailsGuadianQuery({
 *   variables: {
 *      uniqueInput: // value for 'uniqueInput'
 *   },
 * });
 */
export function useDetailsGuadianQuery(baseOptions: Apollo.QueryHookOptions<DetailsGuadianQuery, DetailsGuadianQueryVariables> & ({ variables: DetailsGuadianQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<DetailsGuadianQuery, DetailsGuadianQueryVariables>(DetailsGuadianDocument, options);
      }
export function useDetailsGuadianLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<DetailsGuadianQuery, DetailsGuadianQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<DetailsGuadianQuery, DetailsGuadianQueryVariables>(DetailsGuadianDocument, options);
        }
export function useDetailsGuadianSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<DetailsGuadianQuery, DetailsGuadianQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<DetailsGuadianQuery, DetailsGuadianQueryVariables>(DetailsGuadianDocument, options);
        }
export type DetailsGuadianQueryHookResult = ReturnType<typeof useDetailsGuadianQuery>;
export type DetailsGuadianLazyQueryHookResult = ReturnType<typeof useDetailsGuadianLazyQuery>;
export type DetailsGuadianSuspenseQueryHookResult = ReturnType<typeof useDetailsGuadianSuspenseQuery>;
export type DetailsGuadianQueryResult = Apollo.QueryResult<DetailsGuadianQuery, DetailsGuadianQueryVariables>;
export const StadiumPermissionsDocument = gql`
    query stadiumPermissions {
  stadiumPermissions {
    data {
      stadium_permission_id
      stadium_permission_code
      name
      description
    }
  }
}
    `;

/**
 * __useStadiumPermissionsQuery__
 *
 * To run a query within a React component, call `useStadiumPermissionsQuery` and pass it any options that fit your needs.
 * When your component renders, `useStadiumPermissionsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useStadiumPermissionsQuery({
 *   variables: {
 *   },
 * });
 */
export function useStadiumPermissionsQuery(baseOptions?: Apollo.QueryHookOptions<StadiumPermissionsQuery, StadiumPermissionsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<StadiumPermissionsQuery, StadiumPermissionsQueryVariables>(StadiumPermissionsDocument, options);
      }
export function useStadiumPermissionsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<StadiumPermissionsQuery, StadiumPermissionsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<StadiumPermissionsQuery, StadiumPermissionsQueryVariables>(StadiumPermissionsDocument, options);
        }
export function useStadiumPermissionsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<StadiumPermissionsQuery, StadiumPermissionsQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<StadiumPermissionsQuery, StadiumPermissionsQueryVariables>(StadiumPermissionsDocument, options);
        }
export type StadiumPermissionsQueryHookResult = ReturnType<typeof useStadiumPermissionsQuery>;
export type StadiumPermissionsLazyQueryHookResult = ReturnType<typeof useStadiumPermissionsLazyQuery>;
export type StadiumPermissionsSuspenseQueryHookResult = ReturnType<typeof useStadiumPermissionsSuspenseQuery>;
export type StadiumPermissionsQueryResult = Apollo.QueryResult<StadiumPermissionsQuery, StadiumPermissionsQueryVariables>;
export const CreateStadiumRoleDocument = gql`
    mutation createStadiumRole($createStadiumRoleInput: CreateStadiumRoleInput!) {
  createStadiumRole(createStadiumRoleInput: $createStadiumRoleInput) {
    name
  }
}
    `;
export type CreateStadiumRoleMutationFn = Apollo.MutationFunction<CreateStadiumRoleMutation, CreateStadiumRoleMutationVariables>;

/**
 * __useCreateStadiumRoleMutation__
 *
 * To run a mutation, you first call `useCreateStadiumRoleMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateStadiumRoleMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createStadiumRoleMutation, { data, loading, error }] = useCreateStadiumRoleMutation({
 *   variables: {
 *      createStadiumRoleInput: // value for 'createStadiumRoleInput'
 *   },
 * });
 */
export function useCreateStadiumRoleMutation(baseOptions?: Apollo.MutationHookOptions<CreateStadiumRoleMutation, CreateStadiumRoleMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateStadiumRoleMutation, CreateStadiumRoleMutationVariables>(CreateStadiumRoleDocument, options);
      }
export type CreateStadiumRoleMutationHookResult = ReturnType<typeof useCreateStadiumRoleMutation>;
export type CreateStadiumRoleMutationResult = Apollo.MutationResult<CreateStadiumRoleMutation>;
export type CreateStadiumRoleMutationOptions = Apollo.BaseMutationOptions<CreateStadiumRoleMutation, CreateStadiumRoleMutationVariables>;
export const UpdateStadiumRoleDocument = gql`
    mutation updateStadiumRole($updateStadiumRoleInput: UpdateStadiumRoleInput!) {
  updateStadiumRole(updateStadiumRoleInput: $updateStadiumRoleInput) {
    name
  }
}
    `;
export type UpdateStadiumRoleMutationFn = Apollo.MutationFunction<UpdateStadiumRoleMutation, UpdateStadiumRoleMutationVariables>;

/**
 * __useUpdateStadiumRoleMutation__
 *
 * To run a mutation, you first call `useUpdateStadiumRoleMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateStadiumRoleMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateStadiumRoleMutation, { data, loading, error }] = useUpdateStadiumRoleMutation({
 *   variables: {
 *      updateStadiumRoleInput: // value for 'updateStadiumRoleInput'
 *   },
 * });
 */
export function useUpdateStadiumRoleMutation(baseOptions?: Apollo.MutationHookOptions<UpdateStadiumRoleMutation, UpdateStadiumRoleMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateStadiumRoleMutation, UpdateStadiumRoleMutationVariables>(UpdateStadiumRoleDocument, options);
      }
export type UpdateStadiumRoleMutationHookResult = ReturnType<typeof useUpdateStadiumRoleMutation>;
export type UpdateStadiumRoleMutationResult = Apollo.MutationResult<UpdateStadiumRoleMutation>;
export type UpdateStadiumRoleMutationOptions = Apollo.BaseMutationOptions<UpdateStadiumRoleMutation, UpdateStadiumRoleMutationVariables>;
export const StadiumRolesDocument = gql`
    query stadiumRoles($paginationInput: PaginationInput, $stadiumRoleFindOptionsInput: StadiumRoleFindOptionsInput) {
  stadiumRoles(
    paginationInput: $paginationInput
    stadiumRoleFindOptionsInput: $stadiumRoleFindOptionsInput
  ) {
    data {
      created_at
      description
      is_coach
      name
      stadium_role_id
      stadium_id
      permissions {
        data {
          stadium_permission_code
        }
      }
    }
    pageInfo {
      pageCount
      totalCount
    }
  }
}
    `;

/**
 * __useStadiumRolesQuery__
 *
 * To run a query within a React component, call `useStadiumRolesQuery` and pass it any options that fit your needs.
 * When your component renders, `useStadiumRolesQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useStadiumRolesQuery({
 *   variables: {
 *      paginationInput: // value for 'paginationInput'
 *      stadiumRoleFindOptionsInput: // value for 'stadiumRoleFindOptionsInput'
 *   },
 * });
 */
export function useStadiumRolesQuery(baseOptions?: Apollo.QueryHookOptions<StadiumRolesQuery, StadiumRolesQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<StadiumRolesQuery, StadiumRolesQueryVariables>(StadiumRolesDocument, options);
      }
export function useStadiumRolesLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<StadiumRolesQuery, StadiumRolesQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<StadiumRolesQuery, StadiumRolesQueryVariables>(StadiumRolesDocument, options);
        }
export function useStadiumRolesSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<StadiumRolesQuery, StadiumRolesQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<StadiumRolesQuery, StadiumRolesQueryVariables>(StadiumRolesDocument, options);
        }
export type StadiumRolesQueryHookResult = ReturnType<typeof useStadiumRolesQuery>;
export type StadiumRolesLazyQueryHookResult = ReturnType<typeof useStadiumRolesLazyQuery>;
export type StadiumRolesSuspenseQueryHookResult = ReturnType<typeof useStadiumRolesSuspenseQuery>;
export type StadiumRolesQueryResult = Apollo.QueryResult<StadiumRolesQuery, StadiumRolesQueryVariables>;
export const DeleteStadiumRoleDocument = gql`
    mutation deleteStadiumRole($uniqueInput: UniqueInput!) {
  deleteStadiumRole(uniqueInput: $uniqueInput) {
    name
  }
}
    `;
export type DeleteStadiumRoleMutationFn = Apollo.MutationFunction<DeleteStadiumRoleMutation, DeleteStadiumRoleMutationVariables>;

/**
 * __useDeleteStadiumRoleMutation__
 *
 * To run a mutation, you first call `useDeleteStadiumRoleMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteStadiumRoleMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteStadiumRoleMutation, { data, loading, error }] = useDeleteStadiumRoleMutation({
 *   variables: {
 *      uniqueInput: // value for 'uniqueInput'
 *   },
 * });
 */
export function useDeleteStadiumRoleMutation(baseOptions?: Apollo.MutationHookOptions<DeleteStadiumRoleMutation, DeleteStadiumRoleMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<DeleteStadiumRoleMutation, DeleteStadiumRoleMutationVariables>(DeleteStadiumRoleDocument, options);
      }
export type DeleteStadiumRoleMutationHookResult = ReturnType<typeof useDeleteStadiumRoleMutation>;
export type DeleteStadiumRoleMutationResult = Apollo.MutationResult<DeleteStadiumRoleMutation>;
export type DeleteStadiumRoleMutationOptions = Apollo.BaseMutationOptions<DeleteStadiumRoleMutation, DeleteStadiumRoleMutationVariables>;
export const StadiumRoleDocument = gql`
    query stadiumRole($uniqueInput: UniqueInput!) {
  stadiumRole(uniqueInput: $uniqueInput) {
    created_at
    description
    is_coach
    name
    permissions {
      data {
        name
        stadium_permission_id
        stadium_permission_code
      }
    }
  }
}
    `;

/**
 * __useStadiumRoleQuery__
 *
 * To run a query within a React component, call `useStadiumRoleQuery` and pass it any options that fit your needs.
 * When your component renders, `useStadiumRoleQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useStadiumRoleQuery({
 *   variables: {
 *      uniqueInput: // value for 'uniqueInput'
 *   },
 * });
 */
export function useStadiumRoleQuery(baseOptions: Apollo.QueryHookOptions<StadiumRoleQuery, StadiumRoleQueryVariables> & ({ variables: StadiumRoleQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<StadiumRoleQuery, StadiumRoleQueryVariables>(StadiumRoleDocument, options);
      }
export function useStadiumRoleLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<StadiumRoleQuery, StadiumRoleQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<StadiumRoleQuery, StadiumRoleQueryVariables>(StadiumRoleDocument, options);
        }
export function useStadiumRoleSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<StadiumRoleQuery, StadiumRoleQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<StadiumRoleQuery, StadiumRoleQueryVariables>(StadiumRoleDocument, options);
        }
export type StadiumRoleQueryHookResult = ReturnType<typeof useStadiumRoleQuery>;
export type StadiumRoleLazyQueryHookResult = ReturnType<typeof useStadiumRoleLazyQuery>;
export type StadiumRoleSuspenseQueryHookResult = ReturnType<typeof useStadiumRoleSuspenseQuery>;
export type StadiumRoleQueryResult = Apollo.QueryResult<StadiumRoleQuery, StadiumRoleQueryVariables>;
export const CurrentStadiumStatsDocument = gql`
    query currentStadiumStats($currentStadiumStatsInput: CurrentStadiumStatsInput!) {
  currentStadiumStats(currentStadiumStatsInput: $currentStadiumStatsInput) {
    absent_participants
    grouped_net_income {
      month
      net_income
      total_income
      total_outcome
      year
      day
      hour
    }
    paid_invoices
    pending_events
    present_participants
    total_invoices
  }
}
    `;

/**
 * __useCurrentStadiumStatsQuery__
 *
 * To run a query within a React component, call `useCurrentStadiumStatsQuery` and pass it any options that fit your needs.
 * When your component renders, `useCurrentStadiumStatsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useCurrentStadiumStatsQuery({
 *   variables: {
 *      currentStadiumStatsInput: // value for 'currentStadiumStatsInput'
 *   },
 * });
 */
export function useCurrentStadiumStatsQuery(baseOptions: Apollo.QueryHookOptions<CurrentStadiumStatsQuery, CurrentStadiumStatsQueryVariables> & ({ variables: CurrentStadiumStatsQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<CurrentStadiumStatsQuery, CurrentStadiumStatsQueryVariables>(CurrentStadiumStatsDocument, options);
      }
export function useCurrentStadiumStatsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<CurrentStadiumStatsQuery, CurrentStadiumStatsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<CurrentStadiumStatsQuery, CurrentStadiumStatsQueryVariables>(CurrentStadiumStatsDocument, options);
        }
export function useCurrentStadiumStatsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<CurrentStadiumStatsQuery, CurrentStadiumStatsQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<CurrentStadiumStatsQuery, CurrentStadiumStatsQueryVariables>(CurrentStadiumStatsDocument, options);
        }
export type CurrentStadiumStatsQueryHookResult = ReturnType<typeof useCurrentStadiumStatsQuery>;
export type CurrentStadiumStatsLazyQueryHookResult = ReturnType<typeof useCurrentStadiumStatsLazyQuery>;
export type CurrentStadiumStatsSuspenseQueryHookResult = ReturnType<typeof useCurrentStadiumStatsSuspenseQuery>;
export type CurrentStadiumStatsQueryResult = Apollo.QueryResult<CurrentStadiumStatsQuery, CurrentStadiumStatsQueryVariables>;
export const GetMyStadiumDocument = gql`
    query getMyStadium($uniqueInput: UniqueInput!, $paginationInput: PaginationInput) {
  myStadium(uniqueInput: $uniqueInput) {
    stadium_id
    phone
    name
    status
    academy_insurance_price
    academy_monthly_price
    academy_registration_fee
    max_allowed_absences
    images {
      data {
        url
        preview: url
        id: file_id
        name: original_name
      }
    }
    cover {
      url
      preview: url
      id: file_id
      name: original_name
    }
    logo {
      url
      preview: url
      id: file_id
      name: original_name
    }
    description
    address {
      longitude
      latitude
      post_code
      custom_value
    }
    is_default
    turfs(paginationInput: $paginationInput) {
      pageInfo {
        pageCount
        totalCount
      }
      data {
        length
        width
        turf_id
        price
        players_capacity
        created_at
        name
        status
        type
      }
    }
    opening_time
    closing_time
    email
    logo {
      url
    }
  }
}
    `;

/**
 * __useGetMyStadiumQuery__
 *
 * To run a query within a React component, call `useGetMyStadiumQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetMyStadiumQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetMyStadiumQuery({
 *   variables: {
 *      uniqueInput: // value for 'uniqueInput'
 *      paginationInput: // value for 'paginationInput'
 *   },
 * });
 */
export function useGetMyStadiumQuery(baseOptions: Apollo.QueryHookOptions<GetMyStadiumQuery, GetMyStadiumQueryVariables> & ({ variables: GetMyStadiumQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetMyStadiumQuery, GetMyStadiumQueryVariables>(GetMyStadiumDocument, options);
      }
export function useGetMyStadiumLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetMyStadiumQuery, GetMyStadiumQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetMyStadiumQuery, GetMyStadiumQueryVariables>(GetMyStadiumDocument, options);
        }
export function useGetMyStadiumSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetMyStadiumQuery, GetMyStadiumQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetMyStadiumQuery, GetMyStadiumQueryVariables>(GetMyStadiumDocument, options);
        }
export type GetMyStadiumQueryHookResult = ReturnType<typeof useGetMyStadiumQuery>;
export type GetMyStadiumLazyQueryHookResult = ReturnType<typeof useGetMyStadiumLazyQuery>;
export type GetMyStadiumSuspenseQueryHookResult = ReturnType<typeof useGetMyStadiumSuspenseQuery>;
export type GetMyStadiumQueryResult = Apollo.QueryResult<GetMyStadiumQuery, GetMyStadiumQueryVariables>;
export const GetStadiumDocument = gql`
    query getStadium($uniqueInput: UniqueInput!, $paginationInput: PaginationInput) {
  stadium(uniqueInput: $uniqueInput) {
    phone
    name
    status
    images {
      data {
        url
        file_id
      }
    }
    cover {
      url
      file_id
    }
    logo {
      url
    }
    user {
      first_name
      last_name
      profile_image {
        url
      }
    }
    description
    address {
      longitude
      latitude
      post_code
      custom_value
    }
    turfs(paginationInput: $paginationInput) {
      pageInfo {
        pageCount
        totalCount
      }
      data {
        length
        width
        turf_id
        price
        players_capacity
        created_at
        name
        status
      }
    }
    has_academy_feature
    has_employment_feature
    has_online_payment
  }
}
    `;

/**
 * __useGetStadiumQuery__
 *
 * To run a query within a React component, call `useGetStadiumQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetStadiumQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetStadiumQuery({
 *   variables: {
 *      uniqueInput: // value for 'uniqueInput'
 *      paginationInput: // value for 'paginationInput'
 *   },
 * });
 */
export function useGetStadiumQuery(baseOptions: Apollo.QueryHookOptions<GetStadiumQuery, GetStadiumQueryVariables> & ({ variables: GetStadiumQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetStadiumQuery, GetStadiumQueryVariables>(GetStadiumDocument, options);
      }
export function useGetStadiumLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetStadiumQuery, GetStadiumQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetStadiumQuery, GetStadiumQueryVariables>(GetStadiumDocument, options);
        }
export function useGetStadiumSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetStadiumQuery, GetStadiumQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetStadiumQuery, GetStadiumQueryVariables>(GetStadiumDocument, options);
        }
export type GetStadiumQueryHookResult = ReturnType<typeof useGetStadiumQuery>;
export type GetStadiumLazyQueryHookResult = ReturnType<typeof useGetStadiumLazyQuery>;
export type GetStadiumSuspenseQueryHookResult = ReturnType<typeof useGetStadiumSuspenseQuery>;
export type GetStadiumQueryResult = Apollo.QueryResult<GetStadiumQuery, GetStadiumQueryVariables>;
export const UpdateStadiumStatusDocument = gql`
    mutation UpdateStadiumStatus($input: UpdateStadiumStatusInput!) {
  updateStadiumStatus(updateStadiumStatusInput: $input) {
    name
  }
}
    `;
export type UpdateStadiumStatusMutationFn = Apollo.MutationFunction<UpdateStadiumStatusMutation, UpdateStadiumStatusMutationVariables>;

/**
 * __useUpdateStadiumStatusMutation__
 *
 * To run a mutation, you first call `useUpdateStadiumStatusMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateStadiumStatusMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateStadiumStatusMutation, { data, loading, error }] = useUpdateStadiumStatusMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useUpdateStadiumStatusMutation(baseOptions?: Apollo.MutationHookOptions<UpdateStadiumStatusMutation, UpdateStadiumStatusMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateStadiumStatusMutation, UpdateStadiumStatusMutationVariables>(UpdateStadiumStatusDocument, options);
      }
export type UpdateStadiumStatusMutationHookResult = ReturnType<typeof useUpdateStadiumStatusMutation>;
export type UpdateStadiumStatusMutationResult = Apollo.MutationResult<UpdateStadiumStatusMutation>;
export type UpdateStadiumStatusMutationOptions = Apollo.BaseMutationOptions<UpdateStadiumStatusMutation, UpdateStadiumStatusMutationVariables>;
export const MakeDefaultStadiumDocument = gql`
    mutation makeDefaultStadium($input: UniqueInput!) {
  makeDefaultStadium(uniqueInput: $input) {
    name
  }
}
    `;
export type MakeDefaultStadiumMutationFn = Apollo.MutationFunction<MakeDefaultStadiumMutation, MakeDefaultStadiumMutationVariables>;

/**
 * __useMakeDefaultStadiumMutation__
 *
 * To run a mutation, you first call `useMakeDefaultStadiumMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useMakeDefaultStadiumMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [makeDefaultStadiumMutation, { data, loading, error }] = useMakeDefaultStadiumMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useMakeDefaultStadiumMutation(baseOptions?: Apollo.MutationHookOptions<MakeDefaultStadiumMutation, MakeDefaultStadiumMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<MakeDefaultStadiumMutation, MakeDefaultStadiumMutationVariables>(MakeDefaultStadiumDocument, options);
      }
export type MakeDefaultStadiumMutationHookResult = ReturnType<typeof useMakeDefaultStadiumMutation>;
export type MakeDefaultStadiumMutationResult = Apollo.MutationResult<MakeDefaultStadiumMutation>;
export type MakeDefaultStadiumMutationOptions = Apollo.BaseMutationOptions<MakeDefaultStadiumMutation, MakeDefaultStadiumMutationVariables>;
export const GetStadiumsDocument = gql`
    query getStadiums($paginationInput: PaginationInput, $stadiumFindOptionsInput: StadiumFindOptionsInput) {
  stadiums(
    paginationInput: $paginationInput
    stadiumFindOptionsInput: $stadiumFindOptionsInput
  ) {
    data {
      description
      email
      is_default
      name
      phone
      stadium_id
      status
    }
    pageInfo {
      pageCount
      totalCount
    }
  }
}
    `;

/**
 * __useGetStadiumsQuery__
 *
 * To run a query within a React component, call `useGetStadiumsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetStadiumsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetStadiumsQuery({
 *   variables: {
 *      paginationInput: // value for 'paginationInput'
 *      stadiumFindOptionsInput: // value for 'stadiumFindOptionsInput'
 *   },
 * });
 */
export function useGetStadiumsQuery(baseOptions?: Apollo.QueryHookOptions<GetStadiumsQuery, GetStadiumsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetStadiumsQuery, GetStadiumsQueryVariables>(GetStadiumsDocument, options);
      }
export function useGetStadiumsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetStadiumsQuery, GetStadiumsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetStadiumsQuery, GetStadiumsQueryVariables>(GetStadiumsDocument, options);
        }
export function useGetStadiumsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetStadiumsQuery, GetStadiumsQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetStadiumsQuery, GetStadiumsQueryVariables>(GetStadiumsDocument, options);
        }
export type GetStadiumsQueryHookResult = ReturnType<typeof useGetStadiumsQuery>;
export type GetStadiumsLazyQueryHookResult = ReturnType<typeof useGetStadiumsLazyQuery>;
export type GetStadiumsSuspenseQueryHookResult = ReturnType<typeof useGetStadiumsSuspenseQuery>;
export type GetStadiumsQueryResult = Apollo.QueryResult<GetStadiumsQuery, GetStadiumsQueryVariables>;
export const RegisterStadiumDocument = gql`
    mutation RegisterStadium($input: RegisterStadiumInput!) {
  registerStadium(registerStadiumInput: $input) {
    stadium_id
  }
}
    `;
export type RegisterStadiumMutationFn = Apollo.MutationFunction<RegisterStadiumMutation, RegisterStadiumMutationVariables>;

/**
 * __useRegisterStadiumMutation__
 *
 * To run a mutation, you first call `useRegisterStadiumMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useRegisterStadiumMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [registerStadiumMutation, { data, loading, error }] = useRegisterStadiumMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useRegisterStadiumMutation(baseOptions?: Apollo.MutationHookOptions<RegisterStadiumMutation, RegisterStadiumMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<RegisterStadiumMutation, RegisterStadiumMutationVariables>(RegisterStadiumDocument, options);
      }
export type RegisterStadiumMutationHookResult = ReturnType<typeof useRegisterStadiumMutation>;
export type RegisterStadiumMutationResult = Apollo.MutationResult<RegisterStadiumMutation>;
export type RegisterStadiumMutationOptions = Apollo.BaseMutationOptions<RegisterStadiumMutation, RegisterStadiumMutationVariables>;
export const GetMyStadiumsDocument = gql`
    query getMyStadiums($paginationInput: PaginationInput, $stadiumFindOptionsInput: StadiumFindOptionsInput) {
  myStadiums(
    paginationInput: $paginationInput
    stadiumFindOptionsInput: $stadiumFindOptionsInput
  ) {
    data {
      description
      email
      is_default
      name
      cover {
        url
      }
      phone
      stadium_id
      status
      opening_time
      closing_time
    }
  }
}
    `;

/**
 * __useGetMyStadiumsQuery__
 *
 * To run a query within a React component, call `useGetMyStadiumsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetMyStadiumsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetMyStadiumsQuery({
 *   variables: {
 *      paginationInput: // value for 'paginationInput'
 *      stadiumFindOptionsInput: // value for 'stadiumFindOptionsInput'
 *   },
 * });
 */
export function useGetMyStadiumsQuery(baseOptions?: Apollo.QueryHookOptions<GetMyStadiumsQuery, GetMyStadiumsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetMyStadiumsQuery, GetMyStadiumsQueryVariables>(GetMyStadiumsDocument, options);
      }
export function useGetMyStadiumsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetMyStadiumsQuery, GetMyStadiumsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetMyStadiumsQuery, GetMyStadiumsQueryVariables>(GetMyStadiumsDocument, options);
        }
export function useGetMyStadiumsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetMyStadiumsQuery, GetMyStadiumsQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetMyStadiumsQuery, GetMyStadiumsQueryVariables>(GetMyStadiumsDocument, options);
        }
export type GetMyStadiumsQueryHookResult = ReturnType<typeof useGetMyStadiumsQuery>;
export type GetMyStadiumsLazyQueryHookResult = ReturnType<typeof useGetMyStadiumsLazyQuery>;
export type GetMyStadiumsSuspenseQueryHookResult = ReturnType<typeof useGetMyStadiumsSuspenseQuery>;
export type GetMyStadiumsQueryResult = Apollo.QueryResult<GetMyStadiumsQuery, GetMyStadiumsQueryVariables>;
export const SwitchStadiumDocument = gql`
    mutation switchStadium($input: SwitchStadiumInput!) {
  switchStadium(switchStadiumInput: $input) {
    next_step
    token
    refresh_token
    email
  }
}
    `;
export type SwitchStadiumMutationFn = Apollo.MutationFunction<SwitchStadiumMutation, SwitchStadiumMutationVariables>;

/**
 * __useSwitchStadiumMutation__
 *
 * To run a mutation, you first call `useSwitchStadiumMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSwitchStadiumMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [switchStadiumMutation, { data, loading, error }] = useSwitchStadiumMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useSwitchStadiumMutation(baseOptions?: Apollo.MutationHookOptions<SwitchStadiumMutation, SwitchStadiumMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<SwitchStadiumMutation, SwitchStadiumMutationVariables>(SwitchStadiumDocument, options);
      }
export type SwitchStadiumMutationHookResult = ReturnType<typeof useSwitchStadiumMutation>;
export type SwitchStadiumMutationResult = Apollo.MutationResult<SwitchStadiumMutation>;
export type SwitchStadiumMutationOptions = Apollo.BaseMutationOptions<SwitchStadiumMutation, SwitchStadiumMutationVariables>;
export const CreateStadiumDocument = gql`
    mutation createStadium($input: CreateStadiumInput!) {
  createStadium(createStadiumInput: $input) {
    stadium_id
    name
    email
    phone
    description
    status
    user {
      user_id
      user_name
      first_name
      last_name
      force_reset_password
      two_factor_auth
    }
    is_default
  }
}
    `;
export type CreateStadiumMutationFn = Apollo.MutationFunction<CreateStadiumMutation, CreateStadiumMutationVariables>;

/**
 * __useCreateStadiumMutation__
 *
 * To run a mutation, you first call `useCreateStadiumMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateStadiumMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createStadiumMutation, { data, loading, error }] = useCreateStadiumMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useCreateStadiumMutation(baseOptions?: Apollo.MutationHookOptions<CreateStadiumMutation, CreateStadiumMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateStadiumMutation, CreateStadiumMutationVariables>(CreateStadiumDocument, options);
      }
export type CreateStadiumMutationHookResult = ReturnType<typeof useCreateStadiumMutation>;
export type CreateStadiumMutationResult = Apollo.MutationResult<CreateStadiumMutation>;
export type CreateStadiumMutationOptions = Apollo.BaseMutationOptions<CreateStadiumMutation, CreateStadiumMutationVariables>;
export const UpdateStadiumDocument = gql`
    mutation updateStadium($input: UpdateStadiumInput!) {
  updateMyStadium(updateStadiumInput: $input) {
    updated_at
  }
}
    `;
export type UpdateStadiumMutationFn = Apollo.MutationFunction<UpdateStadiumMutation, UpdateStadiumMutationVariables>;

/**
 * __useUpdateStadiumMutation__
 *
 * To run a mutation, you first call `useUpdateStadiumMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateStadiumMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateStadiumMutation, { data, loading, error }] = useUpdateStadiumMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useUpdateStadiumMutation(baseOptions?: Apollo.MutationHookOptions<UpdateStadiumMutation, UpdateStadiumMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateStadiumMutation, UpdateStadiumMutationVariables>(UpdateStadiumDocument, options);
      }
export type UpdateStadiumMutationHookResult = ReturnType<typeof useUpdateStadiumMutation>;
export type UpdateStadiumMutationResult = Apollo.MutationResult<UpdateStadiumMutation>;
export type UpdateStadiumMutationOptions = Apollo.BaseMutationOptions<UpdateStadiumMutation, UpdateStadiumMutationVariables>;
export const AddManualPaymentToEventDocument = gql`
    mutation AddManualPaymentToEvent($addPaymentStadiumEventInput: AddPaymentInput!) {
  addManualPaymentToEvent(
    addPaymentStadiumEventInput: $addPaymentStadiumEventInput
  ) {
    created_at
  }
}
    `;
export type AddManualPaymentToEventMutationFn = Apollo.MutationFunction<AddManualPaymentToEventMutation, AddManualPaymentToEventMutationVariables>;

/**
 * __useAddManualPaymentToEventMutation__
 *
 * To run a mutation, you first call `useAddManualPaymentToEventMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useAddManualPaymentToEventMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [addManualPaymentToEventMutation, { data, loading, error }] = useAddManualPaymentToEventMutation({
 *   variables: {
 *      addPaymentStadiumEventInput: // value for 'addPaymentStadiumEventInput'
 *   },
 * });
 */
export function useAddManualPaymentToEventMutation(baseOptions?: Apollo.MutationHookOptions<AddManualPaymentToEventMutation, AddManualPaymentToEventMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<AddManualPaymentToEventMutation, AddManualPaymentToEventMutationVariables>(AddManualPaymentToEventDocument, options);
      }
export type AddManualPaymentToEventMutationHookResult = ReturnType<typeof useAddManualPaymentToEventMutation>;
export type AddManualPaymentToEventMutationResult = Apollo.MutationResult<AddManualPaymentToEventMutation>;
export type AddManualPaymentToEventMutationOptions = Apollo.BaseMutationOptions<AddManualPaymentToEventMutation, AddManualPaymentToEventMutationVariables>;
export const UpdateStadiumTransactionDocument = gql`
    mutation updateStadiumTransaction($updateStadiumTransactionInput: UpdateStadiumTransactionInput!) {
  updateStadiumTransaction(
    updateStadiumTransactionInput: $updateStadiumTransactionInput
  ) {
    created_at
  }
}
    `;
export type UpdateStadiumTransactionMutationFn = Apollo.MutationFunction<UpdateStadiumTransactionMutation, UpdateStadiumTransactionMutationVariables>;

/**
 * __useUpdateStadiumTransactionMutation__
 *
 * To run a mutation, you first call `useUpdateStadiumTransactionMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateStadiumTransactionMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateStadiumTransactionMutation, { data, loading, error }] = useUpdateStadiumTransactionMutation({
 *   variables: {
 *      updateStadiumTransactionInput: // value for 'updateStadiumTransactionInput'
 *   },
 * });
 */
export function useUpdateStadiumTransactionMutation(baseOptions?: Apollo.MutationHookOptions<UpdateStadiumTransactionMutation, UpdateStadiumTransactionMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateStadiumTransactionMutation, UpdateStadiumTransactionMutationVariables>(UpdateStadiumTransactionDocument, options);
      }
export type UpdateStadiumTransactionMutationHookResult = ReturnType<typeof useUpdateStadiumTransactionMutation>;
export type UpdateStadiumTransactionMutationResult = Apollo.MutationResult<UpdateStadiumTransactionMutation>;
export type UpdateStadiumTransactionMutationOptions = Apollo.BaseMutationOptions<UpdateStadiumTransactionMutation, UpdateStadiumTransactionMutationVariables>;
export const CancelStadiumTransactionDocument = gql`
    mutation cancelStadiumTransaction($uniqueInput: UniqueInput!) {
  cancelStadiumTransaction(uniqueInput: $uniqueInput) {
    created_at
  }
}
    `;
export type CancelStadiumTransactionMutationFn = Apollo.MutationFunction<CancelStadiumTransactionMutation, CancelStadiumTransactionMutationVariables>;

/**
 * __useCancelStadiumTransactionMutation__
 *
 * To run a mutation, you first call `useCancelStadiumTransactionMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCancelStadiumTransactionMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [cancelStadiumTransactionMutation, { data, loading, error }] = useCancelStadiumTransactionMutation({
 *   variables: {
 *      uniqueInput: // value for 'uniqueInput'
 *   },
 * });
 */
export function useCancelStadiumTransactionMutation(baseOptions?: Apollo.MutationHookOptions<CancelStadiumTransactionMutation, CancelStadiumTransactionMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CancelStadiumTransactionMutation, CancelStadiumTransactionMutationVariables>(CancelStadiumTransactionDocument, options);
      }
export type CancelStadiumTransactionMutationHookResult = ReturnType<typeof useCancelStadiumTransactionMutation>;
export type CancelStadiumTransactionMutationResult = Apollo.MutationResult<CancelStadiumTransactionMutation>;
export type CancelStadiumTransactionMutationOptions = Apollo.BaseMutationOptions<CancelStadiumTransactionMutation, CancelStadiumTransactionMutationVariables>;
export const MyTurfDocument = gql`
    query myTurf($paginationInput: PaginationInput, $turfFindOptionsInput: TurfFindOptionsInput) {
  findAllTurf(
    paginationInput: $paginationInput
    turfFindOptionsInput: $turfFindOptionsInput
  ) {
    data {
      created_at
      updated_at
      turf_id
      name
      description
      width
      length
      players_capacity
      price
      status
    }
    pageInfo {
      pageCount
      totalCount
    }
  }
}
    `;

/**
 * __useMyTurfQuery__
 *
 * To run a query within a React component, call `useMyTurfQuery` and pass it any options that fit your needs.
 * When your component renders, `useMyTurfQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useMyTurfQuery({
 *   variables: {
 *      paginationInput: // value for 'paginationInput'
 *      turfFindOptionsInput: // value for 'turfFindOptionsInput'
 *   },
 * });
 */
export function useMyTurfQuery(baseOptions?: Apollo.QueryHookOptions<MyTurfQuery, MyTurfQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<MyTurfQuery, MyTurfQueryVariables>(MyTurfDocument, options);
      }
export function useMyTurfLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<MyTurfQuery, MyTurfQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<MyTurfQuery, MyTurfQueryVariables>(MyTurfDocument, options);
        }
export function useMyTurfSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<MyTurfQuery, MyTurfQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<MyTurfQuery, MyTurfQueryVariables>(MyTurfDocument, options);
        }
export type MyTurfQueryHookResult = ReturnType<typeof useMyTurfQuery>;
export type MyTurfLazyQueryHookResult = ReturnType<typeof useMyTurfLazyQuery>;
export type MyTurfSuspenseQueryHookResult = ReturnType<typeof useMyTurfSuspenseQuery>;
export type MyTurfQueryResult = Apollo.QueryResult<MyTurfQuery, MyTurfQueryVariables>;
export const GetTurfDocument = gql`
    query getTurf($turfFindOptionsInput: TurfFindOptionsInput) {
  findAllTurf(turfFindOptionsInput: $turfFindOptionsInput) {
    data {
      turf_id
      name
      description
      width
      length
      players_capacity
      price
      status
      type
    }
  }
}
    `;

/**
 * __useGetTurfQuery__
 *
 * To run a query within a React component, call `useGetTurfQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetTurfQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetTurfQuery({
 *   variables: {
 *      turfFindOptionsInput: // value for 'turfFindOptionsInput'
 *   },
 * });
 */
export function useGetTurfQuery(baseOptions?: Apollo.QueryHookOptions<GetTurfQuery, GetTurfQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetTurfQuery, GetTurfQueryVariables>(GetTurfDocument, options);
      }
export function useGetTurfLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetTurfQuery, GetTurfQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetTurfQuery, GetTurfQueryVariables>(GetTurfDocument, options);
        }
export function useGetTurfSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetTurfQuery, GetTurfQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetTurfQuery, GetTurfQueryVariables>(GetTurfDocument, options);
        }
export type GetTurfQueryHookResult = ReturnType<typeof useGetTurfQuery>;
export type GetTurfLazyQueryHookResult = ReturnType<typeof useGetTurfLazyQuery>;
export type GetTurfSuspenseQueryHookResult = ReturnType<typeof useGetTurfSuspenseQuery>;
export type GetTurfQueryResult = Apollo.QueryResult<GetTurfQuery, GetTurfQueryVariables>;
export const CreateTurfDocument = gql`
    mutation createTurf($input: CreateTurfInput!) {
  createTurf(createTurfInput: $input) {
    name
  }
}
    `;
export type CreateTurfMutationFn = Apollo.MutationFunction<CreateTurfMutation, CreateTurfMutationVariables>;

/**
 * __useCreateTurfMutation__
 *
 * To run a mutation, you first call `useCreateTurfMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateTurfMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createTurfMutation, { data, loading, error }] = useCreateTurfMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useCreateTurfMutation(baseOptions?: Apollo.MutationHookOptions<CreateTurfMutation, CreateTurfMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateTurfMutation, CreateTurfMutationVariables>(CreateTurfDocument, options);
      }
export type CreateTurfMutationHookResult = ReturnType<typeof useCreateTurfMutation>;
export type CreateTurfMutationResult = Apollo.MutationResult<CreateTurfMutation>;
export type CreateTurfMutationOptions = Apollo.BaseMutationOptions<CreateTurfMutation, CreateTurfMutationVariables>;
export const UpdateTurfDocument = gql`
    mutation UpdateTurf($updateTurfInput: UpdateTurfInput!) {
  updateTurf(updateTurfInput: $updateTurfInput) {
    description
  }
}
    `;
export type UpdateTurfMutationFn = Apollo.MutationFunction<UpdateTurfMutation, UpdateTurfMutationVariables>;

/**
 * __useUpdateTurfMutation__
 *
 * To run a mutation, you first call `useUpdateTurfMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateTurfMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateTurfMutation, { data, loading, error }] = useUpdateTurfMutation({
 *   variables: {
 *      updateTurfInput: // value for 'updateTurfInput'
 *   },
 * });
 */
export function useUpdateTurfMutation(baseOptions?: Apollo.MutationHookOptions<UpdateTurfMutation, UpdateTurfMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateTurfMutation, UpdateTurfMutationVariables>(UpdateTurfDocument, options);
      }
export type UpdateTurfMutationHookResult = ReturnType<typeof useUpdateTurfMutation>;
export type UpdateTurfMutationResult = Apollo.MutationResult<UpdateTurfMutation>;
export type UpdateTurfMutationOptions = Apollo.BaseMutationOptions<UpdateTurfMutation, UpdateTurfMutationVariables>;
export const UpdateMyTurfStatusDocument = gql`
    mutation updateMyTurfStatus($input: UniqueInput!) {
  updateMyTurfStatus(uniqueInput: $input) {
    status
  }
}
    `;
export type UpdateMyTurfStatusMutationFn = Apollo.MutationFunction<UpdateMyTurfStatusMutation, UpdateMyTurfStatusMutationVariables>;

/**
 * __useUpdateMyTurfStatusMutation__
 *
 * To run a mutation, you first call `useUpdateMyTurfStatusMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateMyTurfStatusMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateMyTurfStatusMutation, { data, loading, error }] = useUpdateMyTurfStatusMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useUpdateMyTurfStatusMutation(baseOptions?: Apollo.MutationHookOptions<UpdateMyTurfStatusMutation, UpdateMyTurfStatusMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateMyTurfStatusMutation, UpdateMyTurfStatusMutationVariables>(UpdateMyTurfStatusDocument, options);
      }
export type UpdateMyTurfStatusMutationHookResult = ReturnType<typeof useUpdateMyTurfStatusMutation>;
export type UpdateMyTurfStatusMutationResult = Apollo.MutationResult<UpdateMyTurfStatusMutation>;
export type UpdateMyTurfStatusMutationOptions = Apollo.BaseMutationOptions<UpdateMyTurfStatusMutation, UpdateMyTurfStatusMutationVariables>;
export const DeleteAccountDocument = gql`
    mutation deleteAccount($input: DeleteAccountInput!) {
  deleteMyAccount(deleteAccountInput: $input) {
    user_id
  }
}
    `;
export type DeleteAccountMutationFn = Apollo.MutationFunction<DeleteAccountMutation, DeleteAccountMutationVariables>;

/**
 * __useDeleteAccountMutation__
 *
 * To run a mutation, you first call `useDeleteAccountMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteAccountMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteAccountMutation, { data, loading, error }] = useDeleteAccountMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useDeleteAccountMutation(baseOptions?: Apollo.MutationHookOptions<DeleteAccountMutation, DeleteAccountMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<DeleteAccountMutation, DeleteAccountMutationVariables>(DeleteAccountDocument, options);
      }
export type DeleteAccountMutationHookResult = ReturnType<typeof useDeleteAccountMutation>;
export type DeleteAccountMutationResult = Apollo.MutationResult<DeleteAccountMutation>;
export type DeleteAccountMutationOptions = Apollo.BaseMutationOptions<DeleteAccountMutation, DeleteAccountMutationVariables>;
export const GetUsersDocument = gql`
    query getUsers($paginationInput: PaginationInput, $userFindOptionsInput: UserFindOptionsInput) {
  users(
    paginationInput: $paginationInput
    userFindOptionsInput: $userFindOptionsInput
  ) {
    data {
      last_name
      user_id
      created_at
      first_name
      current_stadium_role {
        stadium_role_id
      }
      phoneNumber {
        phone_number_value
      }
      email {
        is_validated
        email_value
      }
    }
    pageInfo {
      pageCount
      totalCount
    }
  }
}
    `;

/**
 * __useGetUsersQuery__
 *
 * To run a query within a React component, call `useGetUsersQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetUsersQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetUsersQuery({
 *   variables: {
 *      paginationInput: // value for 'paginationInput'
 *      userFindOptionsInput: // value for 'userFindOptionsInput'
 *   },
 * });
 */
export function useGetUsersQuery(baseOptions?: Apollo.QueryHookOptions<GetUsersQuery, GetUsersQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetUsersQuery, GetUsersQueryVariables>(GetUsersDocument, options);
      }
export function useGetUsersLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetUsersQuery, GetUsersQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetUsersQuery, GetUsersQueryVariables>(GetUsersDocument, options);
        }
export function useGetUsersSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetUsersQuery, GetUsersQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetUsersQuery, GetUsersQueryVariables>(GetUsersDocument, options);
        }
export type GetUsersQueryHookResult = ReturnType<typeof useGetUsersQuery>;
export type GetUsersLazyQueryHookResult = ReturnType<typeof useGetUsersLazyQuery>;
export type GetUsersSuspenseQueryHookResult = ReturnType<typeof useGetUsersSuspenseQuery>;
export type GetUsersQueryResult = Apollo.QueryResult<GetUsersQuery, GetUsersQueryVariables>;
export const GetMyProfileDocument = gql`
    query getMyProfile($turfFindOptionsInput: TurfFindOptionsInput) {
  getMyProfile {
    user_id
    email {
      email_id
      email_value
      is_validated
    }
    user_name
    first_name
    last_name
    force_reset_password
    two_factor_auth
    is_new
    is_admin
    stadiums(
      stadiumFindOptionsInput: {filterOption: {field: status, values: "ACTIVE"}}
    ) {
      data {
        stadium_id
        status
      }
    }
    currentStadium {
      name
      stadium_id
      user_id
      turfs(turfFindOptionsInput: $turfFindOptionsInput) {
        data {
          name
          turf_id
          price
        }
      }
      cover {
        url
      }
      session_duration_in_seconds
      has_academy_feature
      has_employment_feature
    }
    current_stadium_permissions {
      data {
        stadium_permission_code
      }
    }
    profile_image {
      url
    }
  }
}
    `;

/**
 * __useGetMyProfileQuery__
 *
 * To run a query within a React component, call `useGetMyProfileQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetMyProfileQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetMyProfileQuery({
 *   variables: {
 *      turfFindOptionsInput: // value for 'turfFindOptionsInput'
 *   },
 * });
 */
export function useGetMyProfileQuery(baseOptions?: Apollo.QueryHookOptions<GetMyProfileQuery, GetMyProfileQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetMyProfileQuery, GetMyProfileQueryVariables>(GetMyProfileDocument, options);
      }
export function useGetMyProfileLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetMyProfileQuery, GetMyProfileQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetMyProfileQuery, GetMyProfileQueryVariables>(GetMyProfileDocument, options);
        }
export function useGetMyProfileSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetMyProfileQuery, GetMyProfileQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetMyProfileQuery, GetMyProfileQueryVariables>(GetMyProfileDocument, options);
        }
export type GetMyProfileQueryHookResult = ReturnType<typeof useGetMyProfileQuery>;
export type GetMyProfileLazyQueryHookResult = ReturnType<typeof useGetMyProfileLazyQuery>;
export type GetMyProfileSuspenseQueryHookResult = ReturnType<typeof useGetMyProfileSuspenseQuery>;
export type GetMyProfileQueryResult = Apollo.QueryResult<GetMyProfileQuery, GetMyProfileQueryVariables>;
export const UpdateProfileDocument = gql`
    mutation updateProfile($input: UpdateProfileInput!) {
  updateProfile(updateProfileInput: $input) {
    user_id
  }
}
    `;
export type UpdateProfileMutationFn = Apollo.MutationFunction<UpdateProfileMutation, UpdateProfileMutationVariables>;

/**
 * __useUpdateProfileMutation__
 *
 * To run a mutation, you first call `useUpdateProfileMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateProfileMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateProfileMutation, { data, loading, error }] = useUpdateProfileMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useUpdateProfileMutation(baseOptions?: Apollo.MutationHookOptions<UpdateProfileMutation, UpdateProfileMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateProfileMutation, UpdateProfileMutationVariables>(UpdateProfileDocument, options);
      }
export type UpdateProfileMutationHookResult = ReturnType<typeof useUpdateProfileMutation>;
export type UpdateProfileMutationResult = Apollo.MutationResult<UpdateProfileMutation>;
export type UpdateProfileMutationOptions = Apollo.BaseMutationOptions<UpdateProfileMutation, UpdateProfileMutationVariables>;
export const DeleteUserDocument = gql`
    mutation deleteUser($input: UniqueInput!) {
  deleteUser(uniqueInput: $input) {
    user_id
  }
}
    `;
export type DeleteUserMutationFn = Apollo.MutationFunction<DeleteUserMutation, DeleteUserMutationVariables>;

/**
 * __useDeleteUserMutation__
 *
 * To run a mutation, you first call `useDeleteUserMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteUserMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteUserMutation, { data, loading, error }] = useDeleteUserMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useDeleteUserMutation(baseOptions?: Apollo.MutationHookOptions<DeleteUserMutation, DeleteUserMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<DeleteUserMutation, DeleteUserMutationVariables>(DeleteUserDocument, options);
      }
export type DeleteUserMutationHookResult = ReturnType<typeof useDeleteUserMutation>;
export type DeleteUserMutationResult = Apollo.MutationResult<DeleteUserMutation>;
export type DeleteUserMutationOptions = Apollo.BaseMutationOptions<DeleteUserMutation, DeleteUserMutationVariables>;