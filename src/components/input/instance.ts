export default interface QInputOption {
    modelValue: string | number | undefined
    label: string
    type?: Type
}

type Type = "text" | "password" | "number"
