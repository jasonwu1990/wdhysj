Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.getUserInfo = function(t) {
  wx.getUserInfo({
    openIdList: ["selfOpenId"],
    success: function(a) {
      exports.userInfo = e = a.data[0], t()
    }
  })
}, exports.setCustomDefaultRankTemplate = function(e) {
  var t = '<view class="container" id="main"> <view class="rankList"> <scrollview class="list" scrollY="true"> ',
    a = e.data;
  if (a)
    for (var s, l = -1, i = a.length - 1; l < i;) s = a[l += 1], t += " ", l % 2 == 1 && (t += ' <view class="listItem listItemOld"> '), t += " ", l % 2 == 0 && (t += ' <view class="listItem"> '), t += ' <view id="listItemUserData"> <text class="listItemNum" value="' + (l + 1) + '"></text> <image class="listHeadImg" src="' + s.avatarUrl + '"></image> <text class="listItemName" value="' + s.nickname + '"></text> <text class="listItemScore" value="' + s.KVDataList[0].value + '"></text></text></view>  </view> ';
  return t += ' </scrollview> <text class="listTips" value="仅展示前 ' + e.data.length + ' 位好友排名"></text> </view></view>'
}, exports.setCustomItemBgRankTemplate = function(t) {
  var a = '<view class="container" id="main"> <view class="rankAreaList"> <scrollview class="scrollviewlist"> ',
    s = t.data,
    l = 0,
    i = 0;
  if (s)
    for (var c, r = -1, n = s.length - 1; r < n;)(c = s[r += 1]).openid === e.openid && (l = c), a += ' <view class="listItem">  <image class="listRankItemBg" src="' + t.rankItemBg + '"></image> ', r <= 2 && (a += ' <image class="listItemNumImg" src="' + c.rankImg + '"></image> '), a += " ", r > 2 && (a += ' <text class="listItemNum" value="' + (r + 1) + '"></text> '), a += ' <image class="listHeadIcon" src="' + c.avatarUrl + '"></image><text class="listItemName" value="' + c.nickname + '"></text> <text class="scoreNum" value="' + c.KVDataList[0].value + '"></text></view> ', c.nickname === e.nickName && c.avatarUrl === e.avatarUrl && (l = r + 1, i = c.KVDataList[0].value);
  var m = ' <view class="myRankItem">  <image class="listRankItemBg" src="openDataContext/render/imgs/myRankBg.png"></image> ';
  return m += ' <text class="listItemNum" value="'.concat(l, '"></text> '), m += ' <image class="listHeadIcon" src="'.concat(e.avatarUrl, '"></image> <text class="listItemName" value="').concat(e.nickName, '"></text> <text class="scoreNum" value="').concat(i, '"></text></view> '), a += " </scrollview>".concat(m, "</view></view>")
}, exports.userInfo = void 0;
var e = null;
exports.userInfo = e;