  // ハンバーガーメニュー
$('.header-hamburger').click(function () {
    $('body').toggleClass('active');
});

$('.main-nav a').click(function () {
    $('body').removeClass('active');
});


// スクロール
$(function(){
  // #で始まるa要素をクリックした場合に処理（"#"←ダブルクォーテンションで囲むのを忘れずに。忘れるとjQueryのバージョンによっては動かない。。）
  $('a[href^="#"]').click(function(){
    // 移動先を0px調整する。0を30にすると30px下にずらすことができる。
    var adjust = -100;
    // スクロールの速度（ミリ秒）
    var speed = 1500;
    // アンカーの値取得 リンク先（href）を取得して、hrefという変数に代入
    var href= $(this).attr("href");
    // 移動先を取得 リンク先(href）のidがある要素を探して、targetに代入
    var target = $(href == "#" || href == "" ? 'html' : href);
    // 移動先を調整 idの要素の位置をoffset()で取得して、positionに代入
    var position = target.offset().top + adjust;
    // スムーススクロール linear（等速） or swing（変速）
    $('body,html').animate({scrollTop:position}, speed, 'swing');
    return false;
  });
});


// Function インビュー
// スクロールして表示領域に入ったらclass付与
$(function () {
  $(".js-fadeUp").on("inview", function () {
    $(this).addClass("is-inview");
  });
});


// Gallery フェードイン
$(function(){
  $(window).scroll(function (){
      $('.fadein').each(function(){
          var position = $(this).offset().top;
          var scroll = $(window).scrollTop();
          var windowHeight = $(window).height();
          if (scroll > position - windowHeight + 200){
              $(function(){
                  $('.fadein').each(function(i){
                      $(this).delay(i * 200).queue(function(){
                          $(this).addClass('active');
                      });
                  });
              });
          }
      });
  });

// モーダル
  $('.photo').click(function() {
    var imgSrc = $(this).children().attr('src');
    $('.bigimg').children().attr('src', imgSrc);
    $('.modal').fadeIn();
    $('body,html').css('overflow-y', 'hidden');
    return false
  });

  $('.close-btn').click(function() {
    $('.modal').fadeOut();
    $('body,html').css('overflow-y', 'visible');
    return false
  });

});


// スライダー
$(function(){
  $('.slider').slick({
    centerMode: true,
    centerPadding: '130px',
    slidesToShow: 3,
    // 矢印のHTMLを挿入する（コピペでOK）
    arrows: true,
    // appendArrows: $('.arrow_box'),
    // prevArrow: '<img class="slide-arrow prev-arrow">',
    // nextArrow: '<img class="slide-arrow next-arrow">',
    responsive: [
      {
        breakpoint: 1100,
        settings: {
          centerPadding: '0',
          slidesToShow: 1
        }
      },
      {
        breakpoint: 650,
        settings: {
          centerPadding: '0',
          slidesToShow: 1
        }
      }
    ]
  });
});