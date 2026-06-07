/**
 * Auto-generated entity types
 * Contains all CMS collection interfaces in a single file 
 */

/**
 * Collection ID: blogcategories
 * Interface for BlogCategories
 */
export interface BlogCategories {
  _id: string;
  _createdDate?: Date;
  _updatedDate?: Date;
  /** @wixFieldType text */
  name?: string;
  /** @wixFieldType text */
  slug?: string;
  /** @wixFieldType number */
  displayOrder?: number;
  /** @wixFieldType text */
  description?: string;
  /** @wixFieldType image - Contains image URL, render with <Image> component, NOT as text */
  categoryImage?: string;
  /** @wixFieldType multi_reference */
  blogposts_multireference?: BlogPosts[];
}


/**
 * Collection ID: blogposts
 * Interface for BlogPosts
 */
export interface BlogPosts {
  _id: string;
  _createdDate?: Date;
  _updatedDate?: Date;
  /** @wixFieldType text */
  title?: string;
  /** @wixFieldType text */
  slug?: string;
  /** @wixFieldType image - Contains image URL, render with <Image> component, NOT as text */
  featuredImage?: string;
  /** @wixFieldType text */
  authorName?: string;
  /** @wixFieldType image - Contains image URL, render with <Image> component, NOT as text */
  authorPhoto?: string;
  /** @wixFieldType datetime */
  publishedDate?: Date | string;
  /** @wixFieldType number */
  readingTime?: number;
  /** @wixFieldType text */
  summary?: string;
  /** @wixFieldType text */
  content?: string;
  /** @wixFieldType text */
  status?: string;
  /** @wixFieldType number */
  viewsCount?: number;
  /** @wixFieldType number */
  commentsCount?: number;
  /** @wixFieldType text */
  category?: string;
  /** @wixFieldType number */
  likesCount?: number;
  /** @wixFieldType multi_reference */
  multireference?: BlogCategories[];
  /** @wixFieldType rich_content */
  richcontent?: any;
}


/**
 * Collection ID: industryalignedprograms
 * Interface for IndustryAlignedPrograms
 */
export interface IndustryAlignedPrograms {
  _id: string;
  _createdDate?: Date;
  _updatedDate?: Date;
  /** @wixFieldType text */
  subtitle?: string;
  /** @wixFieldType text */
  loanDetails?: string;
  /** @wixFieldType text */
  programTitle?: string;
  /** @wixFieldType text */
  title?: string;
  /** @wixFieldType text */
  category?: string;
  /** @wixFieldType image - Contains image URL, render with <Image> component, NOT as text */
  image?: string;
  /** @wixFieldType text */
  programDescription?: string;
  /** @wixFieldType text */
  svgIconPath?: string;
  /** @wixFieldType text */
  svgIconViewBox?: string;
  /** @wixFieldType text */
  callToActionText?: string;
  /** @wixFieldType url */
  callToActionUrl?: string;
  /** @wixFieldType richContent - Rich text content (Wix JSON object), parse with richContentToHtml */
  richcontent?: any;
  /** @wixFieldType text */
  buttonTextModal?: string;
  /** @wixFieldType url */
  buttonUrlModal?: string;
  /** @wixFieldType text */
  financialInstitution?: string;
}


/**
 * Collection ID: GeeEvents
 * Interface for GeeEvents
 */
export interface GeeEvents {
  _id: string;
  _createdDate?: Date;
  _updatedDate?: Date;
  /** @wixFieldType text */
  title?: string;
  /** @wixFieldType datetime */
  datetime?: Date | string;
  /** @wixFieldType address - Returns address object with {formatted, city, country, ...} */
  address?: { formatted?: string; city?: string; country?: string; [key: string]: any };
  /** @wixFieldType text */
  eventInfo?: string;
  /** @wixFieldType text */
  eventContent?: string;
  /** @wixFieldType image - Contains image URL, render with <Image> component */
  imageEvent?: string;
}


/**
 * Collection ID: FinancialprovidersLogos
 * Interface for FinancialProvidersLogos
 */
export interface FinancialProvidersLogos {
  _id: string;
  _createdDate?: Date;
  _updatedDate?: Date;
  /** @wixFieldType image - Contains image URL, render with <Image> component */
  image?: string;
}


/**
 * Collection ID: reviews
 * Interface for Reviews
 */
export interface Reviews {
  _id: string;
  _createdDate?: Date;
  _updatedDate?: Date;
  /** @wixFieldType number */
  rating?: number;
  /** @wixFieldType image - Contains image URL, render with <Image> component, NOT as text */
  reviewerPhoto?: string;
  /** @wixFieldType text */
  reviewerName?: string;
  /** @wixFieldType text */
  reviewContent?: string;
  /** @wixFieldType datetime */
  reviewDate?: Date | string;
  /** @wixFieldType boolean */
  isApproved?: boolean;
}
