/**
 * customizer.js
 *
 * Theme Customizer enhancements for a better user experience.
 *
 * Contains handlers to make Theme Customizer preview reload changes asynchronously.
 */

( function( $ ) {

	var myCustomizer = window.parent.window.wp.customize;

	// Site title and description.
	wp.customize( 'blogname', function( value ) {
		value.bind( function( to ) {
			$( '.site-title a' ).text( to );
		} );
	} );
	wp.customize( 'blogdescription', function( value ) {
		value.bind( function( to ) {
			$( '.site-description' ).text( to );
		} );
	} );

	// Header text hide and show and text color.
	wp.customize( 'header_textcolor', function( value ) {
		if(value() == 'blank'){
			myCustomizer.control('blogus_title_font_size', function(control) {
				control.container.hide();
			});
		}else{
			myCustomizer.control('blogus_title_font_size', function(control) {
				control.container.show();
			});
		}
		value.bind( function( to ) {
			if ( 'blank' === to ) {
				
				$('.site-title').addClass('d-none');
				$('.site-title-footer').addClass('d-none');
				myCustomizer.control('blogus_title_font_size', function(control) {
					control.container.hide();
				});
			} else {
				
				$('.site-title').removeClass('d-none');
				$('.site-title-footer').removeClass('d-none');
				$( '.site-title a, .site-description' ).css( {
					'color': to
				} );
				myCustomizer.control('blogus_title_font_size', function(control) {
					control.container.show();
				});
			}
		} );
	} );
	wp.customize( 'display_header_tagline', function( value ) {
		if ( ! value() ) {
			$('.site-description').addClass('d-none');
			$('.site-description-footer').addClass('d-none');
		} else {
			$('.site-description').removeClass('d-none');
			$('.site-description-footer').removeClass('d-none');
		}
		value.bind( function( to ) {
			if ( ! to ) {
				$('.site-description').addClass('d-none');
				$('.site-description-footer').addClass('d-none');
			} else {
				$('.site-description').removeClass('d-none');
				$('.site-description-footer').removeClass('d-none');
			}
		} );

	} );
	// Site Title Font Size.
	wp.customize( 'blogus_title_font_size', function( value ) {
		value.bind( function( newVal ) {
			$( '.site-title a' ).css( {
				'font-size': newVal+'px',
			} );
		} );
	} );
	
	// Sidebar Width.
	wp.customize( 'blogus_theme_sidebar_width', function( value ) {
		value.bind( function( newVal ) {
			var contentRightElements = document.querySelectorAll('.content-right');
			var Rightsidebar = document.querySelectorAll('.sidebar-right');
			var Leftsidebar = document.querySelectorAll('.sidebar-left');
			contentRightElements.forEach(function(element) {
				element.style.setProperty('width', `calc((1130px - ${newVal}px))`, 'important');
			});
			Rightsidebar.forEach(function(element) {
				element.style.setProperty('width', `${newVal}px`, 'important');
			});
			Leftsidebar.forEach(function(element) {
				element.style.setProperty('width', `${newVal}px`, 'important');
			});
		} );
	} );
	
	// Footer logo width.
	wp.customize( 'blogus_footer_logo_width', function( value ) {
		value.bind( function( newVal ) {
			$( 'footer .footer-logo img' ).css( {
				'width': newVal+'px',
			} );
		} );
	} );
	
	// Footer logo Height.
	wp.customize( 'blogus_footer_logo_height', function( value ) {
		value.bind( function( newVal ) {
			$( 'footer .footer-logo img' ).css( {
				'height': newVal+'px',
			} );
		} );
	} );
	// Footer Background Image
	wp.customize( 'blogus_footer_widget_background', function( value ) {
		value.bind( function( newVal ) {
			if(newVal !== ''){
				$('footer.footer').css('background-image', 'url(' + newVal + ')');
				$('footer.footer').addClass('back-img');
			}else{
				$('footer.footer').removeAttr('style');
				$('footer.footer').removeClass('back-img');
			}
		});
	});

	// Footer Background overlay color.
	wp.customize( 'blogus_footer_overlay_color', function( value ) {
		value.bind( function( newVal ) {
			if(newVal !== ''){
				$('footer .overlay').css('background', newVal);
			}else{
				$('footer .overlay').css('background', '#0F1012');
			}
		} );
	} );
	// Footer all Text color.
	wp.customize( 'blogus_footer_text_color', function( value ) {
		value.bind( function( newVal ) {
			if(newVal !== ''){
				$('footer .bs-widget p, .site-title-footer a, .site-title-footer a:hover, .site-description-footer, .site-description-footer:hover, footer .bs-widget h6, footer .mg_contact_widget .bs-widget h6, footer .bs-widget ul li a').css('color', newVal);
			}else{
				$('footer .bs-widget p, .site-title-footer a, .site-title-footer a:hover, .site-description-footer, .site-description-footer:hover, footer .bs-widget h6, footer .mg_contact_widget .bs-widget h6, footer .bs-widget ul li a').css('color', '');
			}
		} );
	} );

	// Footer Widget Area Column.
	wp.customize( 'blogus_footer_column_layout', function( value ) {
		var colum = 12 / value();
		var wclass = $('.animated.bs-widget');
		if(wclass.hasClass('col-md-12')){
			wclass.removeClass('col-md-12');
		}else if(wclass.hasClass('col-md-6')){
			wclass.removeClass('col-md-6');
		}else if(wclass.hasClass('col-md-4')){
			wclass.removeClass('col-md-4');
		}else if(wclass.hasClass('col-md-3')){
			wclass.removeClass('col-md-3');
		}
		wclass.addClass(`col-md-${colum}`);

		value.bind( function( newVal ) {
			colum = 12 / newVal;
			wclass = $('.animated.bs-widget');
			if(wclass.hasClass('col-md-12')){
				wclass.removeClass('col-md-12');
			}else if(wclass.hasClass('col-md-6')){
				wclass.removeClass('col-md-6');
			}else if(wclass.hasClass('col-md-4')){
				wclass.removeClass('col-md-4');
			}else if(wclass.hasClass('col-md-3')){
				wclass.removeClass('col-md-3');
			}
			wclass.addClass(`col-md-${colum}`);
			console.log(wclass);
		} );
	} );

	wp.customize( 'scrollup_layout', function( value ) {
		value.bind( function( newVal ) {
			$('.bs_upscr i').removeClass();
			$('.bs_upscr i').addClass(newVal);
		});
	});
	// wp.customize( 'header_textcolor_dark_layout', function( value ) {
	// 	value.bind( function( newVal ) {
	// 		$( 'body.dark .site-title a, body.dark .site-description' ).css( {
	// 			'color': newVal,
	// 		} );
	// 	} );
	// } );

	// Featured Links Background overlay Image.
	wp.customize( 'fatured_post_image_one', function( value ) {
		value.bind( function( newVal ) {
			if(newVal !== ''){
				$('.promoss .one .bs-widget.promo').css('background-image', 'url(' + newVal + ')');
			}else{
				$('.promoss .one .bs-widget.promo').removeAttr('style');
			}
		} );
	} );
	wp.customize( 'fatured_post_image_two', function( value ) {
		value.bind( function( newVal ) {
			if(newVal !== ''){
				$('.promoss .two .bs-widget.promo').css('background-image', 'url(' + newVal + ')');
			}else{
				$('.promoss .two .bs-widget.promo').removeAttr('style');
			}
		} );
	} );
	wp.customize( 'fatured_post_image_three', function( value ) {
		value.bind( function( newVal ) {
			if(newVal !== ''){
				$('.promoss .three .bs-widget.promo').css('background-image', 'url(' + newVal + ')');
			}else{
				$('.promoss .three .bs-widget.promo').removeAttr('style');
			}
		} );
	} );
	wp.customize('background_image', function(value) {
        value.bind(function(newImage) {
            if (newImage) {
                $('.wrapper').css('background-color', 'transparent');
            }
        });
    });
	
	function customizePreviewStyle(settingId, target, property, unit = '') {
		wp.customize(settingId, function(value) {
			value.bind(function(newVal) {
				if (property.startsWith('--')) { 
					document.documentElement.style.setProperty(property, newVal + unit);
				} else { 
					let styleElement = document.getElementById('customizer-preview-styles');
					 
					if (!styleElement) {
						styleElement = document.createElement('style');
						styleElement.id = 'customizer-preview-styles';
						document.head.appendChild(styleElement);
					}
					 
					let styleContent = styleElement.innerHTML;
					 
					const regex = new RegExp(`${target}\\s*{[^}]*}`, 'g');
					styleContent = styleContent.replace(regex, '');
					 
					styleContent += `${target} { ${property}: ${newVal + unit}; }`;
					 
					styleElement.innerHTML = styleContent;
				}
			});
		});
	}
	// For a CSS variable
	customizePreviewStyle('site_title_fontfamily', ':root', '--title-font', '');
	customizePreviewStyle('site_title_fontweight', ':root', '--title-weight', '');
	customizePreviewStyle('blogus_menu_fontfamily', ':root', '--menus-font', '');
	customizePreviewStyle('background_color', ':root', '--wrap-color', '');

	// For a normal CSS property
	customizePreviewStyle('blogus_slider_overlay_text_color', '.bs-slide .inner .title a', 'color', '');
	customizePreviewStyle('blogus_footer_copy_bg', 'footer .bs-footer-copyright .bs-footer-overlay-copyright', 'background-color','');
	customizePreviewStyle('blogus_footer_copy_text', 'footer .bs-footer-copyright p, footer .bs-footer-copyright a', 'color','');
	customizePreviewStyle('blogus_slider_title_font_size', '.homemain .bs-slide .inner .title', 'font-size','px');
	customizePreviewStyle('primary_menu_bg_color', 'header.bs-default .navbar-collapse ul, .navbar-wp .dropdown-menu > li > a:hover, .navbar-wp .dropdown-menu > li > a:focus', 'background', '');

	/**
     * Build a CSS shorthand value string from a device's dimension data.
     *
     * @param {Object} deviceData  { top, right, bottom, left, unit }
     * @returns {string|null}      e.g. "20px 10px" or null if all sides empty
     */
    function buildShorthand( deviceData ) {
        if ( ! deviceData ) return null;
 
        var unit = deviceData.unit || 'px';
        var t    = deviceData.top    !== undefined && deviceData.top    !== '' ? deviceData.top    : null;
        var r    = deviceData.right  !== undefined && deviceData.right  !== '' ? deviceData.right  : null;
        var b    = deviceData.bottom !== undefined && deviceData.bottom !== '' ? deviceData.bottom : null;
        var l    = deviceData.left   !== undefined && deviceData.left   !== '' ? deviceData.left   : null;
 
        // All sides empty — nothing to output
        if ( t === null && r === null && b === null && l === null ) {
            return null;
        }
 
        // Fill nulls with '0' only when at least one side has a value
        t = t !== null ? t : '0';
        r = r !== null ? r : '0';
        b = b !== null ? b : '0';
        l = l !== null ? l : '0';
 
        // Shorthand compression
        if ( t === r && r === b && b === l ) {
            return t + unit;
        } else if ( t === b && r === l ) {
            return t + unit + ' ' + r + unit;
        } else if ( r === l ) {
            return t + unit + ' ' + r + unit + ' ' + b + unit;
        } else {
            return t + unit + ' ' + r + unit + ' ' + b + unit + ' ' + l + unit;
        }
    }
 
    /**
     * Inject or update a <style> tag in the preview frame head.
     *
     * @param {string} styleId   Unique ID for the <style> tag
     * @param {string} css       Full CSS string to inject
     */
    function injectStyle( styleId, css ) {
        var $style = $( '#' + styleId );
        if ( $style.length ) {
            $style.html( css );
        } else {
            $( 'head' ).append( '<style id="' + styleId + '">' + css + '</style>' );
        }
    }
 
    /**
     * Register a single dimension control for live preview.
     *
     * @param {string} settingId   The wp.customize setting key e.g. 'pages_desk_padding'
     * @param {string} selector    CSS selector e.g. '.bs-card-box.padding-20'
     * @param {string} property    CSS property e.g. 'padding' or 'border-radius'
     */
    function blogus_dimension_preview( settingId, selector, property ) {
 
        wp.customize( settingId, function( setting ) {
            setting.bind( function( newValue ) {
 
                var data = newValue;
 
                // Decode JSON string if needed
                if ( typeof data === 'string' ) {
                    try {
                        data = JSON.parse( data );
                    } catch (e) {
                        console.warn( 'Blogus Preview: could not parse dimension value for ' + settingId );
                        return;
                    }
                }
 
                if ( typeof data !== 'object' || data === null ) return;
 
                var css      = '';
                var styleId  = 'blogus-preview-' + settingId.replace( /_/g, '-' );
 
                // Desktop — base styles, no media query wrapper
                var desktopShorthand = buildShorthand( data.desktop );
                if ( desktopShorthand ) {
                    css += selector + ' { ' + property + ': ' + desktopShorthand + ' !important; } ';
                }
 
                // Tablet
                var tabletShorthand = buildShorthand( data.tablet );
                if ( tabletShorthand ) {
                    css += '@media (max-width: 991px) { ';
                    css += selector + ' { ' + property + ': ' + tabletShorthand + ' !important; } ';
                    css += '} ';
                }
 
                // Mobile
                var mobileShorthand = buildShorthand( data.mobile );
                if ( mobileShorthand ) {
                    css += '@media (max-width: 576px) { ';
                    css += selector + ' { ' + property + ': ' + mobileShorthand + ' !important; } ';
                    css += '} ';
                }
 
                injectStyle( styleId, css );
            } );
        } );
    }
 
    // -------------------------------------------------------------------------
    // Register all your dimension controls below
    // -------------------------------------------------------------------------
 
    blogus_dimension_preview( 'blogus_logo_margin', '.bs-default .site-logo a.navbar-brand', 'margin' );


	// Multi Choose 
	function blogusMultiChoosePreview(settingId, selector, attribute) {
        attribute = attribute || 'displayON';

        wp.customize(settingId, function(value) {
            value.bind(function(newVal) {
                var attrValue = '';

                if (Array.isArray(newVal)) {
                    attrValue = newVal.join(',');
                } else if (typeof newVal === 'string') {
                    attrValue = newVal.trim();
                }

                $(selector).attr(attribute, attrValue);
            });
        });
    }
    blogusMultiChoosePreview('blogus_menu_search', '.right-nav .msearch');
    blogusMultiChoosePreview('blogus_menu_subscriber', '.right-nav .subscribe-btn');
    blogusMultiChoosePreview('blogus_lite_dark_switcher', '.right-nav .switch');

	/**
	 * Define the Live Preview Configuration for Range Controls.
	 *
	*/
    function range_live_load( setting, selector, properties, media_query = true ) {
        wp.customize( setting, function( value ) {
            value.bind( function( to ) {
                var data = {};
                try {
                    data = JSON.parse( to );
                } catch ( e ) {
                    data = { desktop: to };
                }
                var getValue = function( device ) {
                    return typeof data[ device ] !== 'undefined' ? data[ device ] : '';
                };

                var getUnit = function( device ) {
                    return data[ device + '_unit' ] || data.unit || '';
                };

                var build = function( value, unit ) {

                    if ( value === '' ) {
                        return '';
                    }

                    var css = '';

                    properties.forEach( function( property ) {
                        css += property + ':' + value + unit + ';';
                    } );

                    return css;
                };

                var css = selector + '{' + build( getValue( 'desktop' ), getUnit( 'desktop' ) ) + '}';

                if ( media_query ) {
                    css += '@media (max-width:991px){' + selector + '{' + build( getValue( 'tablet' ), getUnit( 'tablet' ) ) + '}}';
                    css += '@media (max-width:575px){' + selector + '{' + build( getValue( 'mobile' ), getUnit( 'mobile' ) ) + '}}';
                }

                var style = 'customizer-' + setting;

                $( '.' + style ).remove();
                $( 'head' ).append( '<style class="' + style + '">' + css + '</style>' );

            } );

        } );

    }

    range_live_load( 'side_main_logo_width', '.bs-default .site-logo a.navbar-brand', [ 'width' ] );
    range_live_load( 'blogus_footer_logo_width', 'footer .footer-logo img', [ 'width' ] );
    range_live_load( 'blogus_footer_logo_height', 'footer .footer-logo img', [ 'height' ] );


} )( jQuery );


(function (api) {
  var seen = {}, s = { tf: '', tw: '400', mf: '' };
  var clean = v => String(v || '').split(',')[0].replace(/['"]/g, '').trim();
  var st = (k, v) => s[k] = k === 'tw' ? String(v || '400') : clean(v);

  function load(f, w) {
    w = parseInt(w, 10);
    if (!f || !(w >= 100 && w <= 900) || (seen[f] = seen[f] || {})[w]) return;
    seen[f][w] = 1;
    document.head.appendChild(Object.assign(document.createElement('link'), {
      rel: 'stylesheet',
      href: 'https://fonts.googleapis.com/css2?family=' + encodeURIComponent(f).replace(/%20/g, '+') +
            ':wght@' + Object.keys(seen[f]).sort((a, b) => a - b).join(';') + '&display=swap'
    }));
  }

  [['site_title_fontfamily', 'tf'], ['site_title_fontweight', 'tw'], ['blogus_menu_fontfamily', 'mf']]
    .forEach(([id, k]) => api(id, o => {
      st(k, o.get());
      o.bind(v => { st(k, v); load(s.tf, s.tw); load(s.mf, 400); });
    }));
})(wp.customize);