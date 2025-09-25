import type {App} from "vue"
import QInput from "./components/input/QInput.vue"
import {vAsyncDelete, vDelete} from "./directives"

export {QInput, vAsyncDelete, vDelete}

export default {
    install(app: App) {
        app.component("q-input", QInput)
        app.directive("delete", vDelete)
        app.directive("asyncDelete", vAsyncDelete)
    }
}
