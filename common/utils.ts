import { computed } from 'vue'
import en from '../assets/json/personal-info.json'
import ar from '../assets/json/personal-info.ar.json'

export type PersonalInfo = typeof en

export function usePersonalInfo() {
    const { locale, defaultLocale } = useI18n()

    return computed<PersonalInfo>(() =>
        (locale.value === defaultLocale ? en : ar) as unknown as PersonalInfo
    )
}
