/**
 * Auto-generated entity types
 * Contains all CMS collection interfaces in a single file 
 */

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
 * Collection ID: blogPosts
 * Interface for BlogPost
 */
export interface BlogPost {
  _id: string;
  _createdDate?: Date;
  _updatedDate?: Date;
  /** @wixFieldType text */
  title?: string;
  /** @wixFieldType text */
  slug?: string;
  /** @wixFieldType text */
  excerpt?: string;
  /** @wixFieldType text */
  content?: string;
  /** @wixFieldType image - Contains image URL, render with <Image> component, NOT as text */
  coverImage?: string;
  /** @wixFieldType text */
  author?: string;
  /** @wixFieldType date */
  publishedDate?: Date | string;
  /** @wixFieldType text */
  category?: string;
  /** @wixFieldType number */
  readTime?: number;
  /** @wixFieldType boolean */
  published?: boolean;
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
