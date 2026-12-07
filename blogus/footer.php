<?php
/**
 * The template for displaying the footer.
 *
 * Contains the closing of the #content div and all content after.
 *
 * @package Blogus
 */ ?>
<!--==================== Missed ====================-->
<div class="missed">
  <?php do_action('blogus_action_footer_missed_section'); ?>
</div> 
<!-- end missed -->
<!--==================== FOOTER AREA ====================-->
    <footer class="footer back-img">
      <div class="overlay">
        <?php do_action('blogus_footer_widget_area_content'); ?>
        <?php do_action('blogus_footer_bottom_area_content'); ?>
        <div class="bs-footer-copyright">
          <?php do_action('blogus_footer_copyright_content'); ?>
        </div>
      </div>
      <!--/overlay-->
    </footer>
    <!--/footer-->
  </div>
  <!--/wrapper-->
  <!--Scroll To Top-->
    <?php blogus_scrolltoup(); ?>
  <!--/Scroll To Top-->
  <!-- Modal -->
    <?php do_action('blogus_search_model_content'); ?>                         
  <!-- /Modal -->
<?php wp_footer(); ?>
</body>
</html>