import {ObjectDirective} from "vue";

interface DeleteEl extends HTMLElement {
    _deleteTimer?: ReturnType<typeof setTimeout>;
}

export const vAsyncDelete: ObjectDirective<HTMLElement> = {
    mounted(el) {
        const _el = el as DeleteEl
        _el._deleteTimer = setTimeout(() => {
            el.parentElement?.removeChild(el)
        }, 3000)
    },//
    unmounted(el) {
        const _el = el as DeleteEl
        if (_el._deleteTimer) clearTimeout(_el._deleteTimer)
        delete _el._deleteTimer
    },//
}
