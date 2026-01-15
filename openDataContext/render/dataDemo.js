Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.friendRankData = void 0, exports.getWXFriendRankData = function(t, e) {
  wx.getFriendCloudStorage({
    keyList: t,
    success: function(t) {
      a.data = t.data, a.data.sort((function(a, t) {
        return t.KVDataList[0].value - a.KVDataList[0].value
      })), a.rankItemBg = "openDataContext/render/imgs/rankitemBg.png";
      for (var n = 0; n < a.data.length; n++) {
        var r = 3;
        n < 3 && (r = n + 1), a.data[n].rankImg = "openDataContext/render/imgs/rank_" + r + ".png"
      }
      e && e()
    },
    fail: function(a) {
      e && e(a.data)
    }
  })
};
var a = {
  data: [],
  rankItemBg: ""
};
exports.friendRankData = a;