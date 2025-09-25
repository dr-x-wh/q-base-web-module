import {ObjectDirective} from "vue";

export const vDelete: ObjectDirective<HTMLElement, boolean> = {
    mounted(el, binding) {
        if (binding.value) el.parentElement?.removeChild(el)
    },
}
