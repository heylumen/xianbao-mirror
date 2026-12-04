/*!
 * @author Mochu
 * @copyright (C) http://www.73so.com
 * @Buyurl https://app.zblogcn.com/?id=1712
 */

window.mochuUsCsrf = '';
function mochuUsCsrfRefresh() {
    if (typeof $ === 'undefined' || typeof bloghost === 'undefined') { return; }
    $.getJSON(bloghost + 'zb_users/plugin/mochu_us/json/csrf.php', {}, function (res) {
        if (res && res.code == 0 && res.data) { window.mochuUsCsrf = res.data; }
    });
}
if (typeof window.mochuUsCsrfStarted === 'undefined') {
    window.mochuUsCsrfStarted = true;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', mochuUsCsrfRefresh);
    } else {
        mochuUsCsrfRefresh();
    }
    setInterval(mochuUsCsrfRefresh, 20 * 60 * 1000);
}



(function(){
    if($('#mochu_us_post_article').length > 0 || $("#mochu_us_post_shoucang").length > 0){
        var artid = 0;
        if($('#mochu_us_post_article').length > 0){
            artid = $('#mochu_us_post_article').attr('data-id');
        }else if($("#mochu_us_post_shoucang").length > 0){
            artid = $('#mochu_us_post_shoucang').attr('data-id');
        }
        $.ajax({
            type: "POST",
            url: bloghost + "zb_users/plugin/mochu_us/function_user.php?act=article_cache",
            data: {
                'id':artid,
                'hide': ($('#mochu_us_post_article').length > 0),
                'buts': ($('#mochu_us_post_shoucang').length > 0),
            },
            dataType: "json",
            success: function (res) {
                if(res.hide != ''){
                    $('#mochu_us_post_article').css("display","block").html(res.hide);
                }
                if(res.buts != ''){
                    $("#mochu_us_post_shoucang").html(res.buts);
                }
            }
        });
    }
}());


window.mochu_us_arthides = function(aid)
{
    var inde = xbUI.load(2);
    $.ajax({
        type: 'POST',
        url: bloghost + "zb_users/plugin/mochu_us/function_user.php?act=arthidebuys",
        data: {'aid':aid},
        dataType: 'json',
        success: function (res) {
            xbUI.close(inde);
            if(res.code == '0'){
                xbUI.toast(res.msg);
                $('.mochu_us_artziyuan').addClass('mochu_us_artziyuan_res').html('').html(res.html);
            } else if(res.code == 'url'){
                xbUI.open({
                    type: 0,
                    shadeClose: true,
                    title:['提示:'],
                    content: res.msg,
                    btn: [res.butname, '关闭'],
                    yes: function () {
                        window.open(res.url, "_blank");
                        xbUI.closeAll();
                    }
                });
            } else if(res.code == 'payrmb'){
                xbUI.open({
                    title: '购买资源：',
                    type: 1,
                    size: 'sm',
                    area: ['300px', 'auto'],
                    closeBtn: 0,
                    content: res.html,  
                });

            } else {
                xbUI.alert(res.msg, { icon: 0 });
            }
        },error:function(){xbUI.close(inde);xbUI.alert('Error!', { icon: 0 });}
    });
};

window.mochu_us_arthidevipfree = function(aid)
{
    var inde = xbUI.load(2);
    $.ajax({
        type: 'POST',
        url: bloghost + "zb_users/plugin/mochu_us/function_user.php?act=arthidebuys_free",
        data: {'aid':aid},
        dataType: 'json',
        success: function (res) {
            xbUI.close(inde);
            if(res.code == '0'){
                xbUI.toast(res.msg);
                $('.mochu_us_artziyuan').addClass('mochu_us_artziyuan_res').html('').html(res.html);
            } else if(res.code == 'url'){
                xbUI.open({
                    type: 0,
                    shadeClose: true,
                    title:['提示:'],
                    content: res.msg,
                    btn: [res.butname, '关闭'],
                    yes: function () {
                        window.open(res.url, "_blank");
                        xbUI.closeAll();
                    }
                });
            } else {
                xbUI.alert(res.msg, { icon: 0 });
            }
        },error:function(){xbUI.close(inde);xbUI.alert('Error!', { icon: 0 });}
    });
}




$("body").on("click", "#mochu-us-xubuy", function () { var inde = xbUI.load(2); var id = $(this).attr("data-type"); $.post(bloghost + "zb_users/plugin/mochu_us/function_user.php?act=buyxuweizhang", { "id": id, "csrfToken": window.mochuUsCsrf }, function (res) { xbUI.closeAll(); if (res.code == 1) { xbUI.alert(res.msg, { icon: 0 }) } else { xbUI.toast(res.msg, { icon: 1 }); $('.mochu_us_article_buy_content').html(res.centent);} }, "json") });


$("body").on('click', '.Sign', function () { Sign(); }); function Sign() { var index = xbUI.load(2); $.getJSON(bloghost +"zb_users/plugin/mochu_us/cmd.php?act=qiandao", {}, function (res) { xbUI.closeAll(); if (res.code == 1) { xbUI.alert(res.msg, { icon: 0 }) } else { xbUI.alert(res.msg, { icon: 1 }) } }) };

function xbCollNotify(id, on, size) {
    try { document.dispatchEvent(new CustomEvent("xbcolltoggle", { detail: { id: id, on: !!on, size: size } })); } catch (e) {}
    if (window.jQuery) { try { jQuery(document).trigger("xbcolltoggle", [id, !!on, size]); } catch (e) {} }
}
$("body").on("click", ".mochu-us-coll", function () { var id = $(this).attr("date-acid");  $.post(bloghost +"zb_users/plugin/mochu_us/function_user.php?act=addshoucang",  { "id": id, "csrfToken": window.mochuUsCsrf },  function (res) {  if (res.code == 1) { xbUI.alert(res.msg, { icon: 0 }); } else if (res.code == 0){  xbUI.toast(res.msg, { icon: 1 });  var $b = $(".mochu-us-coll"); if (!$b.find("i.iconfont,svg.xb-ic").length) { $b.text("已收藏 | " + res.size); } $b.addClass('mochu-us-buttonhover'); xbCollNotify(id, true, res.size); }else{xbUI.toast(res.msg, { icon: 1 }); var $b2 = $(".mochu-us-coll"); if (!$b2.find("i.iconfont,svg.xb-ic").length) { $b2.text("收藏 | " + res.size); } $b2.removeClass('mochu-us-buttonhover'); xbCollNotify(id, false, res.size); } }, "json")});   
$('body').on('click','.mochu-us-zan',function(){ var id = $(this).attr('date-acid'); $.ajax({ type: "POST", url: bloghost +"zb_users/plugin/mochu_us/function_user.php?act=zan", data: {'id':id,'csrfToken':window.mochuUsCsrf}, dataType: "json", success: function (res) { if(res.code == 1){ xbUI.alert(res.msg, { icon: 0 }); } else if (res.code == 0){ $('.mochu-us-zan').text('已赞 | '+res.size); $('.mochu-us-zan').addClass('mochu-us-buttonhover'); }else{ $('.mochu-us-zan').text('点赞 | '+res.size);  $('.mochu-us-zan').removeClass('mochu-us-buttonhover');} }, error: function () {xbUI.alert('数据获取失败', { icon: 0 }); }});});
$('body').on('click','.mochu-us-shangbutton',function(){ $('.mochu-us-shangbutton').removeClass('mochu-us-shangbuttons'); $(this).addClass('mochu-us-shangbuttons');});
$('body').on('click', '.mochu-us-shang', function () { var index = xbUI.load(2); var id = $(this).attr('date-acid'); $.ajax({ type: "POST", url: bloghost +"zb_users/plugin/mochu_us/function_user.php?act=shanghtml", data: { 'id': id }, dataType: "json", success: function (res) {xbUI.closeAll(); if(res.code == 1){ xbUI.alert(res.msg, { icon: 0 }); }else{ xbUI.open({ title:['打赏作者：'], type: 1, size: 'sm', area: ['350px', 'auto'], content: res.html  }); } }, error: function () { xbUI.closeAll(); xbUI.alert('数据获取失败', { icon: 0 }); } }); });
$('body').on('click','.mochu-us-shang-div-span',function(){ var index = xbUI.load(2); var id = $('.mochu-us-shang').attr('date-acid'); var giod = $('.mochu-us-shangbuttons').attr('data-d'); $.ajax({ type: "POST", url: bloghost+"zb_users/plugin/mochu_us/function_user.php?act=shang", data: { 'id': id,'giod':giod,'csrfToken':window.mochuUsCsrf }, dataType: "json", success: function (res) { xbUI.closeAll(); if (res.code == 1) { xbUI.toast(res.msg, { icon: 5 });} else { xbUI.toast(res.msg, { icon: 6}); } },error: function () {xbUI.closeAll();xbUI.alert('数据获取失败', { icon: 0 });}});});

$('body').on('click','.mochu_us_article_buy_cha',function(){ var index = xbUI.load(2); var id = $(this).attr('data-type'); $.ajax({ type: "POST", url: bloghost + "zb_users/plugin/mochu_us/function_user.php?act=article_vip_cha", data: { 'id': id}, dataType: "json", success: function (res) { xbUI.closeAll(); if (res.code == 1) { xbUI.alert(res.msg, { icon: 0 }); } else { xbUI.alert(res.msg, { icon: 1 }); $('.mochu_us_article_buy_content').html(res.html); }}, error: function () {xbUI.closeAll(); xbUI.alert('数据获取失败', { icon: 0 });}});});
$('body').on('click','#mochu-us-xubuy_rmb',function(){ var pay_type = $(this).attr('data-pay'); var articleid = $(this).attr('data-type'); if(pay_type == 1){article_paytype();}else{ pay_article(pay_type);}});
function article_paytype() { var jine = $('#mochu-us-xubuy_rmb').attr('data-jine'); var jine = '需要支付<span style="color: #FF5722; margin: 0 5px;">' + jine + '元</span>购买此内容'; var paytype = '<div data-type="2" class="mochu_upvippaytype mochu_upvippay"><img class="mochu_zhifuing" src="/zb_users/plugin/mochu_us/src/style/img/zhifubaopay.png">支付宝</div> <div data-type="3" class="mochu_upvippaytype"><img class="mochu_zhifuing" src="/zb_users/plugin/mochu_us/src/style/img/weixinpay.png">微信支付</div>'; var html = '<div class="mochu_upvippaycentent"><div style="height: 40px; line-height: 40px; font-size: 16px; margin-bottom: 0px; margin-top: 5px;">' + jine + '</div>' + paytype + '</div>'; xbUI.open({ title: ['支付选择：', 'font-size:14px;'], type: 1, size: 'sm', area: ['300px', '200px'], content: html, id: 'mochu_us_article_buys_alert', btn: ['立即支付','取消支付'], btnAlign: 'c', yes: function (index, layero) { var type = $('.mochu_upvippay').attr('data-type');pay_article(type);}});}
function pay_article(type){ var id = $('#mochu-us-xubuy_rmb').attr('data-type'); var url = bloghost + 'zb_users/plugin/mochu_us/page/pay.php?type=BuyArticle&buytype=' + id + '&paytype=' + type ; window.open(url, "_blank"); xbUI.alert('你已发起支付请求<br/>支付成功后,请刷新此页面!', { icon: 3 }, function () {window.location.reload()}); }
$('body').on('click', '.mochu_upvippaytype', function () {$('.mochu_upvippaytype').removeClass('mochu_upvippay');$(this).addClass('mochu_upvippay');});

$("body").on("click",".mochu_us_baochi_login",function(){if ($(".mochu_us_baochi_login").is(":checked")) {logindata = $(".mochu_us_baochi_login").val();} else {logindata = 1;}});$('body').on('click', '.mochu_us_login_page_button', function () { var username = $('#mochu_us_Name').val(); var userpass = $('#mochu_us_password').val(); if (username.length < 1 || userpass.length < 1) { xbUI.alert('账号或密码不能为空', { icon: 0 }); return false; } var index = xbUI.msg('正在登录中，请稍候', { icon: 16, time: false, shade: 0.01 }); $.ajax({ type: "POST", url: bloghost + "zb_users/plugin/mochu_us/cmd.php?act=themelogins", data: {'savedate':logindata,'username': username, 'password': MD5(userpass), }, dataType: "json", success: function (res) { xbUI.closeAll(); if (res.code == 1) { xbUI.alert(res.msg, { icon: 0 }); } else { xbUI.msg('登录成功!', { icon: 1 }, function () { window.location.reload()});}}, error: function () {  xbUI.closeAll();  xbUI.alert('数据获取失败', { icon: 0 }); } }); });

$('body').on('click','.mochu_us_foot_login span',function(){ var wd = $(document).width(); $(".mochu_us_foot_login").animate({ left: "-"+wd+"px"}); setTimeout(function () { $(".mochu_us_foot_open").animate({ left: "-5px" });}, 400); mochu_us_setCookie("Mochu_us_nav", "1", 120);});
$('body').on('click', '.mochu_us_foot_open', function () { setTimeout(function () { $(".mochu_us_foot_login").animate({left: "0px"}); }, 400); $(".mochu_us_foot_open").animate({ left: "-55px" });mochu_us_setCookie("Mochu_us_nav", "2", 120); });$('body').on('click','.mochu_us_logpage',function(){try { if (typeof (eval(MD5)) == "function") { } } catch (e) { $.getScript(bloghost + "zb_system/script/md5.js");}$('.mochu_us_bei').css('display','block');$('.mochu_us_login_page').css('display', 'block');$('.mochu_us_login_page').addClass('mochu_ani');});$('body').on('click','.mochu_us_login_page_title i',function(){$('.mochu_us_bei').css('display', 'none');$('.mochu_us_login_page').css('display', 'none');});
$('body').on('click','.mochu_us_eye',function(){ if($(this).hasClass('m-ey')){ $(this).removeClass('m-ey'); $('#mochu_us_password').attr('type','password'); }else{$(this).addClass('m-ey'); $('#mochu_us_password').attr('type', 'text');}});



function mochu_us_setCookie(name, value, time) { var strsec = time * 1000; var exp = new Date(); exp.setTime(exp.getTime() + strsec * 1); document.cookie = name + "=" + escape(value) + ";expires=" + exp.toGMTString() + ";path=/"; }
function mochu_us_getCookie(name) { var arr, reg = new RegExp("(^| )" + name + "=([^;]*)(;|$)"); if (arr = document.cookie.match(reg)) { return unescape(arr[2]); } else { return null; } }
/* 网站公告弹窗（20261203 去 layer 第 3 批：layer.open 皮肤版 → xbUI 组件库）
   站长截图投诉的就是这条：原 skin:'layui-layer-mochu' + anim:2 + 360px 通栏按钮，与 zinc 令牌冲突。
   契约（任务书 §6 / 本批约束 1）：
     · 尺寸 md=420（公告固定档，§6.4）；标题「网站公告」；去掉 skin / anim。
     · escClose:false + shadeClose:false 必须显式传：误触 ESC / 点遮罩不能让弹窗消失——
       否则用户没点按钮 = 没写 cookie = 每次刷新都弹（原实现同理，遮罩不写 cookie 也能关是缺陷）。
     · 点按钮：写 cookie mochu_us_notice_alert=1（43200s）→ closeAll 清场 → xbUI.alert 小提示。
   失败分支（res.code != 0）沿用原语义：只写 60s 短 cookie 防止每刷新都打接口。 */
$(function(){ if (mochu_us_getCookie("mochu_us_notice_alert") != 1){ $.getJSON(bloghost +'zb_users/plugin/mochu_us/function_user.php?act=notice',{}, function (res) {  if(res.code == 0){  xbUI.open({title: '网站公告', type: 1, size: 'md', closeBtn: 0, escClose: false, shadeClose: false, content: '<div class="mochu_us_notice_alert">'+res.cont+'</div>', btn: ['我已阅读并关闭窗口'], btnAlign: 'c', yes: function () {  mochu_us_setCookie('mochu_us_notice_alert', '1', 43200); xbUI.closeAll();  xbUI.alert('请进入用户中心，点击左上角"网站公告"！<br/>即可再次查看！', {closeBtn:0,icon:6,title: '小提示'}); } }); }else{ mochu_us_setCookie('mochu_us_notice_alert', '1', 60); } }); } });