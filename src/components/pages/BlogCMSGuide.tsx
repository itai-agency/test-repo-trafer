/**
 * BLOG CMS MANAGEMENT GUIDE
 * 
 * This file documents how to manage the blog system from the Wix CMS Dashboard.
 * The blog is fully connected to two CMS collections: "Blog Posts" and "Blog Categories"
 * 
 * COLLECTIONS OVERVIEW:
 * =====================
 * 
 * 1. BLOG CATEGORIES Collection (blogcategories)
 *    - Used to organize blog posts by category
 *    - Displayed in the category navigation menu on the blog listing page
 *    - Fields:
 *      * name (Text) - Category name (e.g., "Finance Tips", "Investment Guide")
 *      * slug (Text) - URL-friendly identifier (e.g., "finance-tips")
 *      * displayOrder (Number) - Controls menu position (1-3 show in main menu, 4+ in "More" dropdown)
 *      * description (Text) - Category description
 *      * categoryImage (Image) - Optional category image
 * 
 * 2. BLOG POSTS Collection (blogposts)
 *    - Contains all blog post content
 *    - Only posts with status "Published" appear on the website
 *    - Fields:
 *      * title (Text) - Blog post title
 *      * slug (Text) - URL-friendly identifier (e.g., "how-to-save-money")
 *      * featuredImage (Image) - Main image displayed on cards and detail page
 *      * authorName (Text) - Author's name
 *      * authorPhoto (Image) - Author's profile picture
 *      * publishedDate (DateTime) - Publication date and time
 *      * readingTime (Number) - Estimated reading time in minutes
 *      * summary (Text) - Short excerpt shown on blog listing
 *      * content (Text) - Full blog post content (supports HTML/rich text)
 *      * status (Text) - Publication status: "Published", "Draft", or "Archived"
 *      * viewsCount (Number) - Number of times post has been viewed
 *      * commentsCount (Number) - Number of comments
 *      * category (Text) - Category name (must match a category from Blog Categories)
 *      * likesCount (Number) - Number of likes/favorites
 * 
 * HOW TO MANAGE BLOG POSTS:
 * =========================
 * 
 * CREATING A NEW POST:
 * 1. Go to https://manage.wix.com/dashboard/[your-site-id]/database
 * 2. Select "Blog Posts" collection
 * 3. Click "Add Item" or "+" button
 * 4. Fill in all required fields:
 *    - Title: Enter your blog post title
 *    - Slug: Create a URL-friendly version (lowercase, hyphens instead of spaces)
 *    - Featured Image: Upload the main image for the post
 *    - Author Name: Your name or author's name
 *    - Author Photo: Upload author's profile picture
 *    - Published Date: Set the publication date and time
 *    - Reading Time: Estimate in minutes (e.g., 5, 10, 15)
 *    - Summary: Write a brief excerpt (2-3 sentences)
 *    - Content: Write the full blog post content
 *    - Status: Set to "Draft" initially, then "Published" when ready
 *    - Category: Select from existing categories
 *    - Views Count: Start with 0
 *    - Comments Count: Start with 0
 *    - Likes Count: Start with 0
 * 5. Click "Save"
 * 
 * PUBLISHING A POST:
 * 1. Open the blog post in the CMS
 * 2. Change the "Status" field from "Draft" to "Published"
 * 3. Click "Save"
 * 4. The post will immediately appear on the blog listing page
 * 
 * EDITING A POST:
 * 1. Go to Blog Posts collection
 * 2. Click on the post you want to edit
 * 3. Make your changes
 * 4. Click "Save"
 * 5. Changes appear immediately on the website
 * 
 * ARCHIVING A POST:
 * 1. Open the blog post
 * 2. Change Status to "Archived"
 * 3. Click "Save"
 * 4. The post will no longer appear on the website
 * 
 * DELETING A POST:
 * 1. Go to Blog Posts collection
 * 2. Click the three dots menu next to the post
 * 3. Select "Delete"
 * 4. Confirm deletion
 * 
 * MANAGING CATEGORIES:
 * ====================
 * 
 * CREATING A CATEGORY:
 * 1. Go to Blog Categories collection
 * 2. Click "Add Item"
 * 3. Fill in:
 *    - Name: Category name (e.g., "Finance Tips")
 *    - Slug: URL-friendly version (e.g., "finance-tips")
 *    - Display Order: 
 *      * 1-3: Shows in main navigation menu
 *      * 4+: Shows in "More" dropdown
 *    - Description: Brief category description
 *    - Category Image: Optional image for the category
 * 4. Click "Save"
 * 
 * REORDERING CATEGORIES:
 * 1. Edit a category
 * 2. Change the "Display Order" number
 * 3. Save
 * 4. Categories with lower numbers appear first in the menu
 * 
 * WEBSITE FEATURES:
 * =================
 * 
 * BLOG LISTING PAGE (/blog-cms):
 * - Displays all published blog posts as cards
 * - Each card shows:
 *   * Featured image
 *   * Author photo and name
 *   * Published date
 *   * Reading time
 *   * Post title
 *   * Summary excerpt
 *   * View count, comment count, likes count
 *   * Category badge
 * - Category filter menu at top:
 *   * "All Posts" - shows all published posts
 *   * Main categories (1-3) - filter by category
 *   * "More" dropdown - additional categories
 * - "Load More" button for pagination
 * 
 * BLOG DETAIL PAGE (/blog-cms/[slug]):
 * - Full blog post view
 * - Shows:
 *   * Featured image
 *   * Post title
 *   * Author info (photo, name, date)
 *   * Reading time and engagement metrics
 *   * Full post content
 *   * Category badge
 *   * Related posts from same category (up to 3)
 * 
 * IMPORTANT NOTES:
 * ================
 * 
 * 1. SLUG FIELD:
 *    - Must be unique for each post
 *    - Used in the URL (e.g., /blog-cms/how-to-save-money)
 *    - Use lowercase letters, numbers, and hyphens only
 *    - No spaces or special characters
 * 
 * 2. STATUS FIELD:
 *    - Only "Published" posts appear on the website
 *    - Use "Draft" for posts you're still working on
 *    - Use "Archived" to hide posts without deleting them
 * 
 * 3. CATEGORY MATCHING:
 *    - The "category" field in Blog Posts must match a category name from Blog Categories
 *    - If you create a new category, update posts to use it
 * 
 * 4. FEATURED IMAGE:
 *    - Recommended size: 1200x600 pixels
 *    - Formats: JPG, PNG, WebP
 *    - Used on blog cards and detail page
 * 
 * 5. AUTHOR PHOTO:
 *    - Recommended size: 200x200 pixels (square)
 *    - Formats: JPG, PNG, WebP
 *    - Displayed as circular avatar
 * 
 * 6. CONTENT FIELD:
 *    - Supports HTML formatting
 *    - You can paste formatted text from Word or Google Docs
 *    - Line breaks and paragraphs are preserved
 * 
 * 7. READING TIME:
 *    - Estimated time in minutes
 *    - Helps readers decide if they have time to read
 *    - Typically: 5 min for 500 words, 10 min for 1000 words
 * 
 * 8. ENGAGEMENT METRICS:
 *    - Views Count: Automatically tracked (can be manually set)
 *    - Comments Count: Manually update when comments are added
 *    - Likes Count: Manually update or use like button on site
 * 
 * TROUBLESHOOTING:
 * ================
 * 
 * Post not appearing on website?
 * - Check that Status is set to "Published"
 * - Verify the slug is unique
 * - Make sure category matches an existing category name
 * 
 * Category not showing in menu?
 * - Check that Display Order is set (1-3 for main menu, 4+ for dropdown)
 * - Verify the category name is correct
 * 
 * Images not loading?
 * - Ensure images are uploaded to the CMS
 * - Check file format (JPG, PNG, WebP)
 * - Verify file size is reasonable
 * 
 * For more help, visit: https://manage.wix.com/dashboard
 */

export default function BlogCMSGuide() {
  return null;
}
