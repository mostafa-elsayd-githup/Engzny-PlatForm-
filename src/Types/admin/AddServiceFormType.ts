 type ServiceCategory =
  | "تكييفات"
  | "كهرباء"
  | "سباكة"
  | "نجارة وألوميتال"
  | "أجهزة منزلية";
export interface AddServiceFormType {
  title: string;
  category: ServiceCategory;
  price: string;
  short_description: string;
  about_service: string;
}
export interface ServiceItem extends AddServiceFormType{
created_at:string,
id:string
rating:number | null
reviews_count:number | null

}