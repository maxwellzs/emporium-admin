import "bootstrap/dist/css/bootstrap.css"
import toast from '../components/toast.vue'
import {RequestClient} from "../utils.js";


export default {
    data() {
        return {
            username: "",
            password: "",
        }
    },
    messages: {
        AdminLoginRequest: undefined
    },
    components: {
        toast
    },
    methods: {
        async onSubmit() {
            if(this.username === '' || this.password === '') {
                this.$refs.toast.showToast({
                    title: "错误", text: "用户名或者密码不可为空", status: 'warning'
                });
                return;
            }
            try {
                const response = await RequestClient.login(this.username, this.password)
                if(response.state === RequestClient.protoRoot.LoginState.SUCCEEDED) {
                    localStorage.setItem('credential', response.credential)
                    // go to next page
                    window.location.href = '/main.html'
                } else {
                    this.$refs.toast.showToast({
                        title: "错误", text: "账号或者密码错误", status: 'warning'
                    });
                }
            } catch (e) {
                console.error(e);
                this.$refs.toast.showToast({
                    title: "错误", text: e.message, status: 'warning'
                });
            }
        }
    }
}
