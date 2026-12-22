<?php
/**
 * Default theme options.
 *
 * @package Blogus
 */

if (!function_exists('blogus_get_default_theme_options')):

/**
 * Get default theme options
 *
 * @since 1.0.0
 *
 * @return array Default theme options.
 */
function blogus_get_default_theme_options() {

    $defaults = array();

    $defaults['blogus_menu_search'] = array( 'desktop', 'tablet', 'mobile' );
    $defaults['blogus_menu_subscriber'] = array( 'desktop' );
    $defaults['blogus_lite_dark_switcher'] = array( 'desktop' );

    // Frontpage Section.
    $defaults['show_main_news_section'] = 0;
    $defaults['select_main_banner_section_mode'] = 'default';
    $defaults['select_vertical_slider_news_category'] = 0;
 
    $defaults['select_slider_news_category'] = 0;
   
    $defaults['number_of_slides'] = 5;
    $defaults['show_featured_news_section'] = 1;
    $defaults['featured_news_section_title'] = __('Featured Story', 'blogus');
    $defaults['select_featured_news_category'] = 0;
    $defaults['number_of_featured_news'] = 6;

    //Featured Ads Section
    $defaults['fatured_post_image_one'] ="";
    $defaults['featured_post_one_btn_txt'] ="";
    $defaults['featured_post_one_url'] ="";
    $defaults['featured_post_one_url_new_tab']="";

    $defaults['fatured_post_image_two']="";
    $defaults['featured_post_two_btn_txt']="";
    $defaults['featured_post_two_url']="";
    $defaults['featured_post_two_url_new_tab']="";

    $defaults['fatured_post_image_three']="";
    $defaults['featured_post_three_btn_txt']="";
    $defaults['featured_post_three_url']="";
    $defaults['featured_post_three_url_new_tab']="";

    //layout options
    $defaults['blogus_content_layout'] = 'align-content-left';
    $defaults['global_post_date_author_setting'] = 'show-date-author';
    $defaults['global_hide_post_date_author_in_list'] = 1;
    $defaults['global_widget_excerpt_setting'] = 'trimmed-content';
    $defaults['post_image_type'] = 'post_fix_height';
    
    $defaults['frontpage_latest_posts_section_title'] = __('You may have missed', 'blogus');
    $defaults['frontpage_latest_posts_category'] = 0;
    $defaults['number_of_frontpage_latest_posts'] = 4;

    //Single
    $defaults['single_show_featured_image'] = true;
    $defaults['single_show_share_icon'] = true;

    //Footer
    $defaults['blogus_footer_copy_text'] = '';
    $defaults['blogus_footer_copy_bg'] = '';
    $defaults['blogus_footer_text_color'] = '';
    
    // Schema Markup
    $defaults['blogus_enable_schema'] = false;
    
    // Cursor Dot
    $defaults['blogus_enable_cursor_dot'] = false;
    
    // Preloader
    $defaults['blogus_enable_preloader'] = false;
    $defaults['preloader_ad_image'] = '';

    // Logo
    $defaults['blogus_logo_margin'] =  array(
            'desktop' => array('top' => '', 'right' => '', 'bottom' => '', 'left' => '', 'unit' => 'px'),
            'tablet'  => array('top' => '',  'right' => '', 'bottom' => '',  'left' => '', 'unit' => 'px'),
            'mobile'  => array('top' => '',  'right' => '', 'bottom' => '',  'left' => '', 'unit' => 'px'),
        );
    
    $defaults['side_main_logo_width'] = wp_json_encode( array( 'desktop' =>'250', 'tablet' => '200','mobile'  => '150', 'desktop_unit' => 'px', 'tablet_unit' => 'px',  'mobile_unit'  => 'px',) );
    $defaults['blogus_footer_logo_width'] = wp_json_encode( array( 'desktop' =>'210', 'tablet' => '210','mobile'  => '210', 'desktop_unit' => 'px', 'tablet_unit' => 'px',  'mobile_unit'  => 'px',) );
    $defaults['blogus_footer_logo_height'] = wp_json_encode( array( 'desktop' =>'70', 'tablet' => '70','mobile'  => '70', 'desktop_unit' => 'px', 'tablet_unit' => 'px',  'mobile_unit'  => 'px',) );
    $defaults['blogus_slider_title_font_size'] = wp_json_encode( array( 'desktop' =>'45', 'tablet' => '40','mobile'  => '26', 'desktop_unit' => 'px', 'tablet_unit' => 'px',  'mobile_unit'  => 'px',) );

    // filter.
    $defaults = apply_filters('blogus_filter_default_theme_options', $defaults);
	return $defaults;
}

endif;