const dataList = [
  // 开发测试-印度环境
  {
    environmentName: "测试环境(IND-self)", // 环境名称
    // environmentUrl: "http://dev-api.txzfpay.top", // api接口地址
    environmentUrl: "http://127.0.0.1:7001", // api接口地址
    merchantList: [
      // 商户列表
      {
        merchantName: "dev-upi", // 商户名称
        deptId: "1828626242533257218",
        merchantId: "1830962804438577154",
        payCode: "alipay", // 支付代码
      },
    ],
  },

  // 开发测试-中国环境
  {
    environmentName: "测试环境(CHN-channel)", // 环境名称
    environmentUrl: "http://dev-api.txzfpay.top", // api接口地址
    merchantList: [
      // 商户列表

      {
        merchantName: "dev-微信", // 商户名称
        deptId: "1830956833830055937",
        merchantId: "1830957628197679105",
        payCode: "wechat", // 支付代码
      },

      {
        merchantName: "dev-支付宝", // 商户名称
        deptId: "1830956833830055937",
        merchantId: "1830957628197679105",
        payCode: "alipay", // 支付代码
      },

      {
        merchantName: "dev-云闪付", // 商户名称
        deptId: "1830956833830055937",
        merchantId: "1830957628197679105",
        payCode: "ysf", // 支付代码
      },

      {
        merchantName: "dev-银行", // 商户名称
        deptId: "1830956833830055937",
        merchantId: "1830957628197679105",
        payCode: "bank", // 支付代码
      },

    ],
  },

  // 开发测试-越南环境
  {
    environmentName: "测试环境(VNM-agent)", // 环境名称
    environmentUrl: "http://dev-api.txzfpay.top", // api接口地址
    merchantList: [
      // 商户列表
      {
        merchantName: "dev-card", // 商户名称
        deptId: "1833035481592897537",
        merchantId: "1833036489375096833",
        payCode: "card", // 支付代码
      },
    ],
  },

  ///////////////////////////////////////////////////////////////////////////////////////////////
  // 生产环境
  {
    environmentName: "乐趣支付(IND-self)", // 环境名称
    environmentUrl: "https://novo.txzfpay.top", // api接口地址
    merchantList: [
      // 商户列表
      {
        merchantName: "nat-lqpay", // 商户名称
        // 1828695264411209730-1828750975828709377
        deptId: "1828695264411209730",
        merchantId: "1828750975828709377",
        payCode: "upi", // 支付代码
      },
    ],
  },

  // 生产环境 ok
  {
    environmentName: "同富支付(CHN-channel)", // 环境名称
    environmentUrl: "https://novo.txzfpay.top", // api接口地址
    merchantList: [

      // 商户列表
      {
        merchantName: "nat-tf-bank", // 商户名称
        deptId: "1832415921791787009",
        merchantId: "1833029131779661826",
        payCode: "bank", // 支付代码
      },
      // 商户列表
      {
        merchantName: "nat-tf-alipay", // 商户名称
        deptId: "1832415921791787009",
        merchantId: "1833029131779661826",
        payCode: "alipay", // 支付代码
      },
      // 商户列表
      {
        merchantName: "nat-tf-wechat", // 商户名称
        deptId: "1832415921791787009",
        merchantId: "1833029131779661826",
        payCode: "wechat", // 支付代码
      },
      // 商户列表
      {
        merchantName: "nat-tf-ysf", // 商户名称
        deptId: "1832415921791787009",
        merchantId: "1833029131779661826",
        payCode: "ysf", // 支付代码
      },

    ],
  },
];

window.myData = dataList;
