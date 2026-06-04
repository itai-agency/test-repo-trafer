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
 * Collection ID: categories
 * Interface for GoalCategories
 */
export interface GoalCategories {
  _id: string;
  _createdDate?: Date;
  _updatedDate?: Date;
  /** @wixFieldType text */
  name?: string;
  /** @wixFieldType text */
  description?: string;
  /** @wixFieldType text */
  slug?: string;
  /** @wixFieldType text */
  colorCode?: string;
  /** @wixFieldType number */
  displayOrder?: number;
  /** @wixFieldType boolean */
  isActive?: boolean;
  /** @wixFieldType image - Contains image URL, render with <Image> component, NOT as text */
  categoryImage?: string;
}


/**
 * Collection ID: goals
 * Interface for Goals
 */
export interface Goals {
  _id: string;
  _createdDate?: Date;
  _updatedDate?: Date;
  /** @wixFieldType text */
  title?: string;
  /** @wixFieldType text */
  category?: string;
  /** @wixFieldType date */
  deadline?: Date | string;
  /** @wixFieldType text */
  priority?: string;
  /** @wixFieldType text */
  status?: string;
  /** @wixFieldType number */
  progressPercentage?: number;
  /** @wixFieldType text */
  stepsDescription?: string;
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
}


/**
 * Collection ID: lendingprograms
 * Interface for LendingPrograms
 */
export interface LendingPrograms {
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
  programDescription?: string;
  /** @wixFieldType text */
  programSvgIconPath?: string;
  /** @wixFieldType text */
  programSvgIconViewBox?: string;
  /** @wixFieldType text */
  feature1Title?: string;
  /** @wixFieldType text */
  feature1Description?: string;
  /** @wixFieldType text */
  feature1SvgIconPath?: string;
  /** @wixFieldType text */
  feature1SvgIconViewBox?: string;
}
