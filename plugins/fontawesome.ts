import { library, config } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
    faArrowRight,
    faArrowUpRightFromSquare,
    faBriefcase,
    faCertificate,
    faCheck,
    faCopy,
    faDownload,
    faEnvelope,
    faLocationDot,
} from '@fortawesome/free-solid-svg-icons'
import {
    faGithub,
    faLinkedin,
    faTelegram,
    faXTwitter,
} from '@fortawesome/free-brands-svg-icons'

// Let Nuxt handle the Font Awesome CSS
config.autoAddCss = false

library.add(
    faArrowRight,
    faArrowUpRightFromSquare,
    faBriefcase,
    faCertificate,
    faCheck,
    faCopy,
    faDownload,
    faEnvelope,
    faLocationDot,
    faGithub,
    faLinkedin,
    faTelegram,
    faXTwitter,
)

export default defineNuxtPlugin(() => {
    // Icons are registered above; nothing else to do here.
})
