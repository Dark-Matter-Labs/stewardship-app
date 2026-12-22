import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

// The stylesheet is imported above, so Font Awesome need not inject it again.
config.autoAddCss = false;

export default FontAwesomeIcon;
