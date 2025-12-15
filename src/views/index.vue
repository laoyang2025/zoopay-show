<template>
  <div class="form-container">
    <div class="topSty">
      <div style="text-align: center"><label>演示</label></div>

      <!--  选择环境 -->
      <div class="warp_name">
        <p class="selectyl">
          <q-select
            filled
            v-model="environmentName"
            :options="environmentList"
            clearable
            label="选择环境"
            behavior="menu"
            transition-show="jump-up"
            transition-hide="jump-up"
            option-value="environmentName"
            option-label="environmentName"
            class="cursor-pointer"
            @input="changeEnvironment"
            emit-value
            map-options
          />
        </p>

        <!-- 选择商户 -->
        <p class="selectyl">
          <q-select
            filled
            v-model="merchantName"
            :options="merchantList"
            option-value="merchantName"
            option-label="merchantName"
            clearable
            label="选择商户"
            behavior="menu"
            transition-show="jump-up"
            transition-hide="jump-up"
            class="cursor-pointer"
            @input="changeMerchant"
            emit-value
            map-options
          />
        </p>

        <!-- 余额 -->
        <van-list>
          <van-cell title="余额" size="large" :label="balance">
            <template v-slot:default>
              <van-button type="info" class="btn" @click="refreshBalance"><van-icon name="replay" :class="[refresh ? 'refreshIcon' : '']"/>
                刷新
              </van-button>
            </template>
          </van-cell>
        </van-list>
      </div>

      <!-- 下单收款 -->
      <div class="warp_charge">
        <p style="color: rgb(67, 234, 101)">下单收款</p>
        <div style="width: 90%; margin-left: 5%; margin-right: 5%">
          <van-field v-model.trim="amount" type="number" label="金额(元)" />
          <van-button
            type="info"
            style="margin-top: 20px; width: 100%"
            :loading="loading"
            loading-text="请求加载中..."
            @click="onCharge"
            >提交</van-button
          >
        </div>
      </div>

      <!-- <div style="height: 1px; background: rgb(31, 255, 2)"></div> -->

      <!-- 付款 -->
      <div class="warp_withdraw">
        <p style="color: rgb(232, 73, 45)">代付</p>
        <div style="width: 90%; margin-left: 5%; margin-right: 5%">

          <van-field
            v-model.trim="withdrawAmount"
            type="number"
            label="金额(元)"
          />

          <van-field
            v-model.trim="accountUser"
            label="卡户名"
          />

          <van-field
            v-model.trim="accountNo"
            label="卡号"
          />
         
          <van-field
            v-model.trim="accountIfsc"
            label="IFSC"
          />

          <van-field
            v-model.trim="password"
            type="password"
            label="商户密码"
            style="margin-top: 1vh"
          />
          <van-button
            type="info"
            style="margin-top: 20px; width: 100%"
            :loading="withdrawLoading"
            loading-text="请求加载中..."
            @click="onWithdraw"
            >提交</van-button
          >
        </div>
      </div>
      <van-divider></van-divider>
    </div>
  </div>
</template>

<script>
import axiosService from "@/http/form";  // 请求器
import { Toast } from "vant";

export default {
  name: "Index",

  data() {
    return {
      environmentList: window.myData, // 环境列表
      merchantList: [], // 商户选择列表
      selectedEnvironment: window.myData[0], // 默认选择环境
      environmentName: window.myData[0].environmentName, //  默认选中的环境名
      selectedMerchant: window.myData[0].merchantList[0], // 默认选中商户
      merchantName: window.myData[0].merchantList[0].merchantName, //  默认选中的商户名称

      balance: "", // 商户余额
      refresh: false, // ?

      amount: "", // 下单收款金额
      loading: false, // 收款提交加载中

      withdrawLoading: false, // 代付提交加载中
      password: "", // 商户密码 用户代付

      withdrawAmount: "100", // 代付测试金额
      accountUser: "Abhijith Ka", // 代付测试金额
      accountNo: "40261111001495", // 代付测试金额
      accountIfsc: "KLGB0040261", // 代付测试金额

      axios: null, // 请求api
    };
  },

  mounted() {
    this.init();
  },

  methods: {
    init() {

      // 默认第一个环境
      this.environmentName = window.myData[0].environmentName;
      this.selectedEnvironment = window.myData[0];

      // 默认第一个商户
      this.merchantList = this.selectedEnvironment.merchantList;
      this.selectedMerchant = this.merchantList[0];

      // 请求器
      this.axios = axiosService(this.selectedEnvironment.environmentUrl);

      // 刷新余额
      this.refreshBalance();
    },

    // 刷新商户余额
    refreshBalance() {
      this.axios
        .get("/sys/zclient/balance", { params:  this.selectedMerchant})
        .then((res) => {
          this.refresh = false;
          this.balance = res.data.data.balance;
        });
    },

    // 选择环境
    changeEnvironment(name) {
      console.log("changeEnvironment:", name);
      if (name) {
        const selectedEnvironment = window.myData.find(
          (environment) => environment.environmentName === name
        );

        this.selectedEnvironment = selectedEnvironment;
        const { merchantList = [] } = selectedEnvironment;
        console.log("merchantList = ", merchantList)
        this.merchantList = merchantList;
        this.axios = axiosService(selectedEnvironment.environmentUrl);
      } else {
        this.isDisabled = true;
      }
    },

    // 选择商户
    changeMerchant(merchantName) {
      console.log("changeMerchant:", merchantName);
      const selectedMerchant = (this.merchantList.length > 0 && this.merchantList.find((m) => m.merchantName === merchantName)) || {};
      this.selectedMerchant = selectedMerchant;
      console.log("selectedMerchant: ", selectedMerchant)
      this.refresh = true;
      this.refreshBalance();
    },

    // 提交收款
    onCharge() {
      if (!this.amount || Number(this.amount) == 0) {
        Toast.fail("请输入代收金额");
        return false;
      }
      this.loading = true;
      this.axios .get("/sys/zclient/charge", {
          params: { ...this.selectedMerchant, amount: Number(this.amount)}
        })
        .then((res) => {
          const Data = res.data;
          const { code, msg } = Data;
          if (code == 0) {
            this.loading = false;
            Toast.success("提交成功");
            window.open(Data.data.payUrl, "_blank");
          } else {
            this.loading = false;
            Toast.fail(msg);
          }
        });
    },

    // 提交代付
    onWithdraw() {
      if (!this.withdrawAmount || Number(this.withdrawAmount) == 0) {
        Toast.fail("请输入测试金额");
        return false;
      }
      if (!this.password) {
        Toast.fail("请输入商户密码");
        return false;
      }
      this.withdrawLoading = true;

      const params = {
        amount: Number(this.withdrawAmount),
        accountUser: this.accountUser,
        accountNo: this.accountNo,
        accountIfsc: this.accountIfsc,
        password: this.password,
      };
      this.axios
        .get("/sys/zclient/withdraw", { params: {...params, ...this.selectedMerchant} })
        .then((res) => {
          const { code, msg } = res.data;
          if (code == 0) {
            Toast.success("提交成功");
            this.withdrawLoading = false;
            this.refreshBalance();
          } else {
            this.withdrawLoading = false;
            Toast.fail(msg);
          }
        });
    },
  },
};
</script>

<style scoped>
@media screen and (min-width: 750px) {
  .topSty {
    width: 375px;
    margin: 0 auto !important;
    height: 8vh;
    background: url(../../src/img/bg.png) no-repeat;
    color: white;
    font-size: 16px;
    padding-top: 1vh;
    line-height: 5vh;
  }
}
.topSty {
  margin: 0 auto !important;
  height: 6vh;
  background: url(../../src/img/bg.png) no-repeat;
  color: white;
  font-size: 16px;
  padding-top: 1vh;
  line-height: 5vh;
}

.btn {
  height: 3vh;
}
p {
  margin: 0px;
  padding: 0px;
}

.refreshIcon {
  transform: rotate(360deg);
  transition: all 1s;
}

.van-cell {
  border: 1px solid #e0e1e1;
}

.van-field__label {
  width: 3.2rem;
}

.warp_name {
  height: 12vh;
  /* background: #b3eeb2; */
  /* text-align: center; */
}

.warp_charge {
  height: 27vh;
  background: #ffffff;
  text-align: center;
  margin-top: 11vh;
}

.warp_withdraw {
  height: 48vh;
  background: #ffffff;
  text-align: center;
}

.warp_up {
  height: 14vh;
  width: 100%;
  background-color: rgb(246 246 246);
  font-size: 16px;
  /* font-family:"微软雅黑" */
  font-family: "Gill Sans", "Gill Sans MT", Calibri, "Trebuchet MS", sans-serif;
}

.f_txt {
  margin-left: 10%;
  width: 40%;
  text-align: left;
  margin-right: 16%;
  color: rgb(101 100 100);
}

.s_txt {
  text-align: left;
  width: 40%;
  margin-left: 10%;
  margin-right: 10%;
  color: rgb(101 100 100);
}
.selectyl {
  /* background:white; */
}

.warp_down {
  height: 35vh;
  width: 100%;
  background-color: rgb(255, 255, 255);
}

.glossy {
  margin-top: 6vh;
  width: 95%;
  margin-left: 5%;
  margin-right: 5%;
  border-radius: 5px;
}
</style>
