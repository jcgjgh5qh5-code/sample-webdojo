
//------上に戻るボタン------//
$(function() {
    // 変数にクラスを入れる
    var btn = $('.page-top-button');
    
    //スクロールしてページトップから500に達したらボタンを表示
    $(window).on('load scroll', function(){
      if($(this).scrollTop() > 500) {
        btn.addClass('active');
      }else{
        btn.removeClass('active');
      }
    });
    //スクロールしてトップへ戻る
    btn.on('click',function () {
      $('body,html').animate({
        scrollTop: 0
      });
    });
  });
//------ハンバーガーメニュー------//
$('.burger-btn').on('click',function(){
    $('.burger-btn').toggleClass('close');
    $('.bar_nav-wrapper').toggleClass('slide-in');
    $('body').toggleClass('noscroll');
   });
  