import { useState } from "react";
import { getPendingRequestsCount } from "../data/mockLicenseRequests";

// SVG paths from Figma imports
const SVG = {
  arrowLeft: "M2.496 7.9356L7.66525 13.1049C7.81392 13.2535 7.88733 13.4275 7.8855 13.6269C7.8835 13.8262 7.805 14.0034 7.65 14.1586C7.49483 14.3034 7.31917 14.3784 7.123 14.3836C6.92683 14.3888 6.75117 14.3138 6.596 14.1586L0.25575 7.81835C0.162083 7.72468 0.0960833 7.62593 0.0577499 7.5221C0.0192499 7.41827 0 7.3061 0 7.1856C0 7.0651 0.0192499 6.95293 0.0577499 6.8491C0.0960833 6.74527 0.162083 6.64652 0.25575 6.55285L6.596 0.212602C6.7345 0.0741016 6.906 0.0032683 7.1105 0.000101633C7.315 -0.00306503 7.49483 0.0677683 7.65 0.212602C7.805 0.367768 7.8825 0.545935 7.8825 0.747102C7.8825 0.948435 7.805 1.12668 7.65 1.28185L2.496 6.4356H13.873C14.0858 6.4356 14.264 6.50743 14.4075 6.6511C14.5512 6.7946 14.623 6.97277 14.623 7.1856C14.623 7.39843 14.5512 7.5766 14.4075 7.7201C14.264 7.86377 14.0858 7.9356 13.873 7.9356H2.496Z",
  logoTop: "M17.5361 10.1253L8.76735 5.06266L0 10.1253V5.06266L8.76876 0L17.5375 5.06266V10.1253H17.5361Z",
  logoBottom: "M0 0H4.59303V11.1593C4.59303 14.0436 6.74597 15.4482 8.76876 15.4482C10.8071 15.4482 12.9445 14.0054 12.9445 11.1212V0H17.5375V11.4253C17.5375 14.0818 16.7029 16.1315 15.0324 17.5361C13.3618 18.9408 11.2739 19.624 8.73057 19.624C6.18722 19.624 4.09935 18.9408 2.46697 17.5361C0.834582 16.1315 0 14.1582 0 11.5384V0V0Z",
  overview: "M0.75 11C0.5375 11 0.359417 10.9281 0.21575 10.7843C0.0719168 10.6404 0 10.4622 0 10.2497C0 10.0371 0.0719168 9.859 0.21575 9.7155C0.359417 9.57183 0.5375 9.5 0.75 9.5H4.625C4.8375 9.5 5.01558 9.57192 5.15925 9.71575C5.30308 9.85958 5.375 10.0378 5.375 10.2503C5.375 10.4629 5.30308 10.641 5.15925 10.7845C5.01558 10.9282 4.8375 11 4.625 11H0.75ZM0.75 6.25C0.5375 6.25 0.359417 6.17808 0.21575 6.03425C0.0719168 5.89042 0 5.71225 0 5.49975C0 5.28708 0.0719168 5.109 0.21575 4.9655C0.359417 4.82183 0.5375 4.75 0.75 4.75H10.4328C10.6453 4.75 10.8233 4.82192 10.967 4.96575C11.1108 5.10958 11.1828 5.28775 11.1828 5.50025C11.1828 5.71292 11.1108 5.891 10.967 6.0345C10.8233 6.17817 10.6453 6.25 10.4328 6.25H0.75ZM0.75 1.5C0.5375 1.5 0.359417 1.42808 0.21575 1.28425C0.0719168 1.14042 0 0.96225 0 0.74975C0 0.537083 0.0719168 0.359 0.21575 0.2155C0.359417 0.0718332 0.5375 0 0.75 0H16.25C16.4625 0 16.6406 0.0719168 16.7843 0.21575C16.9281 0.359583 17 0.53775 17 0.75025C17 0.962917 16.9281 1.141 16.7843 1.2845C16.6406 1.42817 16.4625 1.5 16.25 1.5H0.75Z",
  manageUsers: "M0 12.3923C0 11.8769 0.133 11.417 0.399 11.0125C0.665 10.608 1.02025 10.2933 1.46475 10.0685C2.41508 9.60367 3.37067 9.24525 4.3315 8.99325C5.2925 8.74142 6.34858 8.6155 7.49975 8.6155C8.65108 8.6155 9.70717 8.74142 10.668 8.99325C11.629 9.24525 12.5847 9.60367 13.535 10.0685C13.9795 10.2933 14.3348 10.608 14.6008 11.0125C14.8668 11.417 14.9998 11.8769 14.9998 12.3923V13.0962C14.9998 13.4987 14.852 13.8526 14.5565 14.1578C14.261 14.4629 13.9023 14.6155 13.4805 14.6155H1.519C1.09733 14.6155 0.73875 14.4678 0.44325 14.1723C0.14775 13.8766 0 13.5179 0 13.0962V12.3923ZM18.8845 14.6155H16.6133C16.7389 14.386 16.8348 14.1418 16.9008 13.8828C16.9668 13.6238 16.9998 13.3616 16.9998 13.0962V12.2692C16.9998 11.6129 16.8391 10.9873 16.5178 10.3925C16.1963 9.79783 15.7403 9.28758 15.1498 8.86175C15.8203 8.96175 16.4568 9.1165 17.0595 9.326C17.662 9.53567 18.237 9.78342 18.7845 10.0692C19.3012 10.3449 19.7002 10.6698 19.9815 11.044C20.2628 11.418 20.4035 11.8264 20.4035 12.2692V13.0962C20.4035 13.5179 20.2558 13.8766 19.9603 14.1723C19.6648 14.4678 19.3062 14.6155 18.8845 14.6155ZM7.49975 7C6.53725 7 5.71333 6.65733 5.028 5.972C4.34267 5.2865 4 4.4625 4 3.5C4 2.5375 4.34267 1.71358 5.028 1.02825C5.71333 0.34275 6.53725 0 7.49975 0C8.46225 0 9.28625 0.34275 9.97175 1.02825C10.6571 1.71358 10.9998 2.5375 10.9998 3.5C10.9998 4.4625 10.6571 5.2865 9.97175 5.972C9.28625 6.65733 8.46225 7 7.49975 7ZM16.1343 3.5C16.1343 4.4625 15.7916 5.2865 15.1063 5.972C14.4209 6.65733 13.597 7 12.6345 7C12.5217 7 12.3781 6.98717 12.2038 6.9615C12.0293 6.93583 11.8857 6.90767 11.773 6.877C12.1673 6.40283 12.4704 5.87683 12.6823 5.299C12.8939 4.72117 12.9998 4.12117 12.9998 3.499C12.9998 2.87667 12.8918 2.27892 12.6758 1.70575C12.4598 1.13275 12.1588 0.60525 11.773 0.12325C11.9165 0.0719165 12.0601 0.0385832 12.2038 0.0232498C12.3473 0.00774982 12.4908 0 12.6345 0C13.597 0 14.4209 0.34275 15.1063 1.02825C15.7916 1.71358 16.1343 2.5375 16.1343 3.5ZM1.49975 13.1155H13.4998V12.3923C13.4998 12.1834 13.4475 11.9976 13.343 11.8347C13.2387 11.6719 13.073 11.5296 12.846 11.4078C12.023 10.9834 11.1756 10.6619 10.3038 10.4433C9.43192 10.2248 8.49725 10.1155 7.49975 10.1155C6.50242 10.1155 5.56783 10.2248 4.696 10.4433C3.82417 10.6619 2.97675 10.9834 2.15375 11.4078C1.92675 11.5296 1.761 11.6719 1.6565 11.8347C1.552 11.9976 1.49975 12.1834 1.49975 12.3923V13.1155ZM7.49975 5.5C8.04975 5.5 8.52058 5.30417 8.91225 4.9125C9.30392 4.52083 9.49975 4.05 9.49975 3.5C9.49975 2.95 9.30392 2.47917 8.91225 2.0875C8.52058 1.69583 8.04975 1.5 7.49975 1.5C6.94975 1.5 6.47892 1.69583 6.08725 2.0875C5.69558 2.47917 5.49975 2.95 5.49975 3.5C5.49975 4.05 5.69558 4.52083 6.08725 4.9125C6.47892 5.30417 6.94975 5.5 7.49975 5.5Z",
  insights: "M12.4038 15C12.1478 15 11.9331 14.9133 11.7598 14.74C11.5866 14.5668 11.5 14.3522 11.5 14.096V10C11.5 9.744 11.5866 9.52933 11.7598 9.356C11.9331 9.18283 12.1478 9.09625 12.4038 9.09625H14.096C14.3522 9.09625 14.5668 9.18283 14.74 9.356C14.9133 9.52933 15 9.744 15 10V14.096C15 14.3522 14.9133 14.5668 14.74 14.74C14.5668 14.9133 14.3522 15 14.096 15H12.4038ZM6.65375 15C6.39775 15 6.18308 14.9133 6.00975 14.74C5.83658 14.5668 5.75 14.3522 5.75 14.096V0.903999C5.75 0.647833 5.83658 0.433167 6.00975 0.260001C6.18308 0.0866673 6.39775 0 6.65375 0H8.34625C8.60225 0 8.81692 0.0866673 8.99025 0.260001C9.16342 0.433167 9.25 0.647833 9.25 0.903999V14.096C9.25 14.3522 9.16342 14.5668 8.99025 14.74C8.81692 14.9133 8.60225 15 8.34625 15H6.65375ZM0.904 15C0.647833 15 0.433167 14.9133 0.26 14.74C0.0866665 14.5668 0 14.3522 0 14.096V5.81225C0 5.55158 0.0866665 5.335 0.26 5.1625C0.433167 4.99017 0.647833 4.904 0.904 4.904H2.59625C2.85225 4.904 3.06692 4.99058 3.24025 5.16375C3.41342 5.33692 3.5 5.55158 3.5 5.80775V14.0915C3.5 14.3523 3.41342 14.5689 3.24025 14.7413C3.06692 14.9138 2.85225 15 2.59625 15H0.904Z",
  manageCourses: "M8.5405 10.7115L12.45 8.20575C12.7052 8.03775 12.8328 7.8025 12.8328 7.5C12.8328 7.1975 12.7052 6.96225 12.45 6.79425L8.5405 4.2885C8.26483 4.10383 7.98083 4.08875 7.6885 4.24325C7.39617 4.39775 7.25 4.64292 7.25 4.97875V10.0213C7.25 10.3571 7.39617 10.6022 7.6885 10.7567C7.98083 10.9112 8.26483 10.8962 8.5405 10.7115ZM1.80775 15C1.30258 15 0.875 14.825 0.525 14.475C0.175 14.125 0 13.6974 0 13.1923V1.80775C0 1.30258 0.175 0.875 0.525 0.525C0.875 0.175 1.30258 0 1.80775 0H17.1923C17.6974 0 18.125 0.175 18.475 0.525C18.825 0.875 19 1.30258 19 1.80775V13.1923C19 13.6974 18.825 14.125 18.475 14.475C18.125 14.825 17.6974 15 17.1923 15H13V16.096C13 16.3538 12.9138 16.5689 12.7413 16.7413C12.5689 16.9138 12.3538 17 12.096 17H6.904C6.64617 17 6.43108 16.9138 6.25875 16.7413C6.08625 16.5689 6 16.3538 6 16.096V15H1.80775ZM1.80775 13.5H17.1923C17.2693 13.5 17.3398 13.4679 17.4038 13.4038C17.4679 13.3398 17.5 13.2693 17.5 13.1923V1.80775C17.5 1.73075 17.4679 1.66025 17.4038 1.59625C17.3398 1.53208 17.2693 1.5 17.1923 1.5H1.80775C1.73075 1.5 1.66025 1.53208 1.59625 1.59625C1.53208 1.66025 1.5 1.73075 1.5 1.80775V13.1923C1.5 13.2693 1.53208 13.3398 1.59625 13.4038C1.66025 13.4679 1.73075 13.5 1.80775 13.5Z",
  assignedLearning: "M1.80775 19C1.31058 19 0.885 18.823 0.531 18.469C0.177 18.115 0 17.6894 0 17.1923V3.80775C0 3.31058 0.177 2.885 0.531 2.531C0.885 2.177 1.31058 2 1.80775 2H6.25775C6.32058 1.44483 6.56292 0.972749 6.98475 0.583749C7.40642 0.194583 7.91308 0 8.50475 0C9.09642 0 9.60317 0.194583 10.025 0.583749C10.4468 0.972749 10.6859 1.44483 10.7423 2H15.1923C15.6894 2 16.115 2.177 16.469 2.531C16.823 2.885 17 3.31058 17 3.80775V17.1923C17 17.6894 16.823 18.115 16.469 18.469C16.115 18.823 15.6894 19 15.1923 19H1.80775ZM1.80775 17.5H15.1923C15.2693 17.5 15.3398 17.4679 15.4038 17.4038C15.4679 17.3398 15.5 17.2693 15.5 17.1923V3.80775C15.5 3.73075 15.4679 3.66025 15.4038 3.59625C15.3398 3.53208 15.2693 3.5 15.1923 3.5H1.80775C1.73075 3.5 1.66025 3.53208 1.59625 3.59625C1.53208 3.66025 1.5 3.73075 1.5 3.80775V17.1923C1.5 17.2693 1.53208 17.3398 1.59625 17.4038C1.66025 17.4679 1.73075 17.5 1.80775 17.5ZM4.5 15.1345H9.5C9.7125 15.1345 9.89058 15.0626 10.0343 14.9188C10.1781 14.7751 10.25 14.5969 10.25 14.3843C10.25 14.1718 10.1781 13.9937 10.0343 13.85C9.89058 13.7065 9.7125 13.6348 9.5 13.6348H4.5C4.2875 13.6348 4.10942 13.7066 3.96575 13.8503C3.82192 13.9941 3.75 14.1723 3.75 14.385C3.75 14.5975 3.82192 14.7756 3.96575 14.9193C4.10942 15.0628 4.2875 15.1345 4.5 15.1345ZM4.5 11.25H12.5C12.7125 11.25 12.8906 11.1781 13.0343 11.0343C13.1781 10.8904 13.25 10.7122 13.25 10.4997C13.25 10.2871 13.1781 10.109 13.0343 9.9655C12.8906 9.82183 12.7125 9.75 12.5 9.75H4.5C4.2875 9.75 4.10942 9.82192 3.96575 9.96575C3.82192 10.1096 3.75 10.2878 3.75 10.5003C3.75 10.7129 3.82192 10.891 3.96575 11.0345C4.10942 11.1782 4.2875 11.25 4.5 11.25ZM4.5 7.36525H12.5C12.7125 7.36525 12.8906 7.29342 13.0343 7.14975C13.1781 7.00592 13.25 6.82767 13.25 6.615C13.25 6.4025 13.1781 6.22442 13.0343 6.08075C12.8906 5.93725 12.7125 5.8655 12.5 5.8655H4.5C4.2875 5.8655 4.10942 5.93742 3.96575 6.08125C3.82192 6.22492 3.75 6.40308 3.75 6.61575C3.75 6.82825 3.82192 7.00633 3.96575 7.15C4.10942 7.2935 4.2875 7.36525 4.5 7.36525ZM8.5 2.84625C8.71667 2.84625 8.89583 2.77542 9.0375 2.63375C9.17917 2.49208 9.25 2.31292 9.25 2.09625C9.25 1.87958 9.17917 1.70042 9.0375 1.55875C8.89583 1.41708 8.71667 1.34625 8.5 1.34625C8.28333 1.34625 8.10417 1.41708 7.9625 1.55875C7.82083 1.70042 7.75 1.87958 7.75 2.09625C7.75 2.31292 7.82083 2.49208 7.9625 2.63375C8.10417 2.77542 8.28333 2.84625 8.5 2.84625Z",
  settings: "M5.75 11.5C4.15283 11.5 2.79525 10.941 1.67725 9.823C0.559083 8.70483 0 7.34717 0 5.75C0 5.47217 0.0202498 5.19442 0.0607498 4.91675C0.101083 4.63892 0.168667 4.37242 0.2635 4.11725C0.327667 3.96342 0.41425 3.84967 0.52325 3.776C0.632083 3.70233 0.755083 3.64883 0.89225 3.6155C1.02958 3.58217 1.16775 3.58467 1.30675 3.623C1.44592 3.6615 1.5725 3.73783 1.6865 3.852L4.35 6.49625L6.49625 4.35L3.8615 1.70575C3.7475 1.59158 3.67125 1.46275 3.63275 1.31925C3.59425 1.17575 3.59167 1.036 3.625 0.9C3.65833 0.764167 3.7135 0.64175 3.7905 0.53275C3.86733 0.42375 3.9795 0.337166 4.127 0.273C4.38217 0.171833 4.64758 0.101 4.92325 0.0604996C5.19875 0.0201662 5.47433 0 5.75 0C7.34733 0 8.705 0.559 9.823 1.677C10.941 2.79517 11.5 4.15283 11.5 5.75C11.5 6.17183 11.4602 6.56475 11.3807 6.92875C11.3012 7.29292 11.182 7.64492 11.023 7.98475L16.4578 13.3885C16.8769 13.806 17.0865 14.3171 17.0865 14.9218C17.0865 15.5264 16.8776 16.0384 16.4598 16.4578C16.0419 16.8769 15.5304 17.0865 14.9253 17.0865C14.3201 17.0865 13.8078 16.8718 13.3885 16.4423L7.98475 11.023C7.63208 11.1757 7.27367 11.2933 6.9095 11.376C6.54517 11.4587 6.15867 11.5 5.75 11.5ZM5.75 10C6.18767 10 6.62533 9.93492 7.063 9.80475C7.5005 9.67475 7.90067 9.47125 8.2635 9.19425L14.4733 15.404C14.5949 15.5257 14.7474 15.584 14.9307 15.579C15.1141 15.5738 15.2667 15.5103 15.3885 15.3885C15.5103 15.2667 15.5712 15.1141 15.5712 14.9307C15.5712 14.7474 15.5103 14.5948 15.3885 14.473L9.179 8.27875C9.45967 7.93258 9.66667 7.53867 9.8 7.097C9.93333 6.65533 10 6.20633 10 5.75C10 4.641 9.60383 3.65958 8.8115 2.80575C8.01917 1.95192 7.01658 1.53333 5.80375 1.55L7.97125 3.71725C8.15192 3.89808 8.24225 4.109 8.24225 4.35C8.24225 4.591 8.15192 4.80192 7.97125 4.98275L4.98275 7.97125C4.80192 8.15192 4.591 8.24225 4.35 8.24225C4.109 8.24225 3.89808 8.15192 3.71725 7.97125L1.55 5.80375C1.5525 7.08708 1.98392 8.10733 2.84425 8.8645C3.70458 9.6215 4.67317 10 5.75 10Z",
  resources: "M8.51925 14.0673C8.80508 14.0673 9.04642 13.9688 9.24325 13.772C9.44008 13.5753 9.5385 13.334 9.5385 13.048C9.5385 12.7622 9.44008 12.5208 9.24325 12.324C9.04642 12.1272 8.80508 12.0288 8.51925 12.0288C8.23342 12.0288 7.99208 12.1272 7.79525 12.324C7.59842 12.5208 7.5 12.7622 7.5 13.048C7.5 13.334 7.59842 13.5753 7.79525 13.772C7.99208 13.9688 8.23342 14.0673 8.51925 14.0673ZM11.7538 5.63275C11.7538 4.80325 11.4721 4.13308 10.9087 3.62225C10.3452 3.11125 9.61158 2.85575 8.70775 2.85575C8.05392 2.85575 7.46033 2.99875 6.927 3.28475C6.39367 3.57058 5.96992 3.9795 5.65575 4.5115C5.56475 4.65633 5.559 4.81467 5.6385 4.9865C5.718 5.15833 5.84875 5.28142 6.03075 5.35575C6.19225 5.41992 6.35892 5.4225 6.53075 5.3635C6.70258 5.3045 6.84425 5.19742 6.95575 5.04225C7.15192 4.75375 7.39067 4.5365 7.672 4.3905C7.9535 4.24433 8.27183 4.17125 8.627 4.17125C9.1385 4.17125 9.55292 4.31225 9.87025 4.59425C10.1876 4.87625 10.3462 5.23775 10.3462 5.67875C10.3462 5.97875 10.2558 6.28267 10.075 6.5905C9.89417 6.89817 9.61017 7.21867 9.223 7.552C8.78967 7.94817 8.46633 8.31292 8.253 8.64625C8.0395 8.97958 7.90583 9.35842 7.852 9.78275C7.825 9.95842 7.87817 10.1196 8.0115 10.2663C8.14483 10.4131 8.31283 10.4865 8.5155 10.4865C8.6975 10.4865 8.86025 10.4266 9.00375 10.3067C9.14742 10.1869 9.23783 10.0257 9.275 9.823C9.325 9.55 9.41983 9.3045 9.5595 9.0865C9.69933 8.8685 9.93592 8.59283 10.2693 8.2595C10.8449 7.684 11.2362 7.21258 11.4432 6.84525C11.6502 6.47792 11.7538 6.07375 11.7538 5.63275ZM1.80775 17C1.30258 17 0.875 16.825 0.525 16.475C0.175 16.125 0 15.6974 0 15.1923V1.80775C0 1.30258 0.175 0.875 0.525 0.525C0.875 0.175 1.30258 0 1.80775 0H15.1923C15.6974 0 16.125 0.175 16.475 0.525C16.825 0.875 17 1.30258 17 1.80775V15.1923C17 15.6974 16.825 16.125 16.475 16.475C16.125 16.825 15.6974 17 15.1923 17H1.80775ZM1.80775 15.5H15.1923C15.2693 15.5 15.3398 15.4679 15.4038 15.4038C15.4679 15.3398 15.5 15.2693 15.5 15.1923V1.80775C15.5 1.73075 15.4679 1.66025 15.4038 1.59625C15.3398 1.53208 15.2693 1.5 15.1923 1.5H1.80775C1.73075 1.5 1.66025 1.53208 1.59625 1.59625C1.53208 1.66025 1.5 1.73075 1.5 1.80775V15.1923C1.5 15.2693 1.53208 15.3398 1.59625 15.4038C1.66025 15.4679 1.73075 15.5 1.80775 15.5Z",
  chevronDown: "M10.59 0L6 4.58L1.41 0L0 1.41L6 7.41L12 1.41L10.59 0Z",
  flame: "M4.375 9.82105C3.15447 9.82105 2.12017 9.39702 1.2721 8.54895C0.424035 7.70088 0 6.66658 0 5.44605C0 4.45964 0.284569 3.50107 0.853708 2.57037C1.42285 1.63966 2.20325 0.82129 3.19492 0.115263C3.38256 -0.0230846 3.57943 -0.0368906 3.78554 0.0738455C3.99156 0.184484 4.09456 0.354234 4.09456 0.583095V1.07776C4.09456 1.43447 4.23962 1.74617 4.52973 2.01285C4.81994 2.27943 5.16211 2.41272 5.55625 2.41272C5.72901 2.41272 5.89633 2.37908 6.05821 2.3118C6.22018 2.24453 6.36883 2.14842 6.50417 2.02349C6.58194 1.94494 6.67411 1.89914 6.78067 1.88612C6.88722 1.87299 6.98649 1.90158 7.07846 1.97187C7.60122 2.38321 8.01053 2.89455 8.30638 3.50589C8.60213 4.11732 8.75 4.76404 8.75 5.44605C8.75 6.66658 8.32597 7.70088 7.4779 8.54895C6.62983 9.39702 5.59553 9.82105 4.375 9.82105ZM0.875 5.44605C0.875 6.03386 1.01544 6.58093 1.29631 7.08726C1.57709 7.5936 1.96316 8.00193 2.45452 8.31226C2.41116 8.23001 2.3801 8.14791 2.36133 8.06595C2.34267 7.98409 2.33333 7.89829 2.33333 7.80855C2.33333 7.53857 2.38515 7.28428 2.48879 7.0457C2.59233 6.80712 2.74094 6.59099 2.9346 6.39732L4.375 4.98055L5.82094 6.39732C6.0147 6.59099 6.16243 6.80712 6.26412 7.0457C6.36582 7.28428 6.41667 7.53857 6.41667 7.80855C6.41667 7.89829 6.40733 7.98409 6.38867 8.06595C6.3699 8.14791 6.33884 8.23001 6.29548 8.31226C6.78684 8.00193 7.17291 7.5936 7.45369 7.08726C7.73456 6.58093 7.875 6.03386 7.875 5.44605C7.875 4.95994 7.78507 4.50057 7.60521 4.06793C7.42535 3.63529 7.16528 3.24883 6.825 2.90855C6.63056 3.03494 6.42639 3.12973 6.2125 3.19293C5.99861 3.25612 5.77986 3.28772 5.55625 3.28772C4.94978 3.28772 4.42536 3.08842 3.983 2.6898C3.54064 2.29119 3.28728 1.79648 3.22292 1.20566C2.46458 1.84363 1.88368 2.52754 1.48021 3.25739C1.07674 3.98733 0.875 4.71689 0.875 5.44605ZM4.375 6.20439L3.54375 7.02105C3.43681 7.128 3.35417 7.24953 3.29583 7.38564C3.2375 7.52175 3.20833 7.66272 3.20833 7.80855C3.20833 8.11967 3.32257 8.38703 3.55104 8.61064C3.77951 8.83425 4.05417 8.94605 4.375 8.94605C4.69583 8.94605 4.97049 8.83425 5.19896 8.61064C5.42743 8.38703 5.54167 8.11967 5.54167 7.80855C5.54167 7.653 5.5125 7.5096 5.45417 7.37835C5.39583 7.2471 5.31319 7.128 5.20625 7.02105L4.375 6.20439Z",
};

// Icon component for menu items
function MenuIcon({ path, viewBox, className = "" }: { path: string; viewBox: string; className?: string }) {
  return (
    <div className={`relative shrink-0 size-[24px] flex items-center justify-center ${className}`}>
      <svg fill="none" viewBox={viewBox} className="w-[17px] h-[17px]">
        <path d={path} fill="#2A2B3F" />
      </svg>
    </div>
  );
}

// Chevron icon for expandable sections
function ChevronIcon({ isExpanded, collapsed }: { isExpanded: boolean; collapsed?: boolean }) {
  if (collapsed) return null;
  return (
    <div className="shrink-0 size-[24px] flex items-center justify-center">
      <svg
        fill="none"
        viewBox="0 0 12 7.41"
        className="w-[12px] h-[7px] transition-transform duration-200"
        style={{ transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)' }}
      >
        <path d={SVG.chevronDown} fill="#2A2B3F" />
      </svg>
    </div>
  );
}

interface SidebarProps {
  currentView: 'overview' | 'licenses' | 'users' | 'user-adoption-funnel' | 'manage-groups' | 'license-requests' | 'assignments' | 'auto-assign-rules' | 'all-courses' | 'custom-courses' | 'create-course' | 'imported-courses' | 'all-learning-paths' | 'all-assessment' | 'billing' | 'roles-permissions';
  onNavigateToUsers: (filter: 'Enterprise' | 'AI Readiness' | 'AI Growth' | 'All') => void;
  onNavigateToLicenses: () => void;
  onNavigateToOverview?: () => void;
  onNavigateToUserAdoptionFunnel: () => void;
  onNavigateToManageGroups: () => void;
  onNavigateToLicenseRequests: () => void;
  onNavigateToAssignments?: () => void;
  onNavigateToAutoAssignRules?: () => void;
  onNavigateToAllCourses?: () => void;
  onNavigateToCustomCourses?: () => void;
  onNavigateToImportedCourses?: () => void;
  onNavigateToAllLearningPaths?: () => void;
  onNavigateToAllAssessment?: () => void;
  onNavigateToBilling?: () => void;
  onNavigateToRolesPermissions?: () => void;
  totalUsers: number;
  licensedUsers: number;
  hasOverages?: boolean;
}

export function Sidebar({ currentView, onNavigateToUsers, onNavigateToLicenses, onNavigateToOverview, onNavigateToUserAdoptionFunnel, onNavigateToManageGroups, onNavigateToLicenseRequests, onNavigateToAssignments, onNavigateToAutoAssignRules, onNavigateToAllCourses, onNavigateToCustomCourses, onNavigateToImportedCourses, onNavigateToAllLearningPaths, onNavigateToAllAssessment, onNavigateToBilling, onNavigateToRolesPermissions, totalUsers, licensedUsers }: SidebarProps) {
  const pendingRequestsCount = getPendingRequestsCount();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const [expandedItems, setExpandedItems] = useState<{ [key: string]: boolean }>({
    "Manage users": true,
    "Insights and reporting": false,
    "Manage courses": currentView === 'all-courses' || currentView === 'custom-courses' || currentView === 'create-course' || currentView === 'imported-courses' || currentView === 'all-learning-paths' || currentView === 'all-assessment',
    "Assigned learning": currentView === 'assignments' || currentView === 'auto-assign-rules',
    "Settings": currentView === 'roles-permissions',
  });

  const toggleExpanded = (key: string) => {
    if (isCollapsed) {
      setIsCollapsed(false);
      setExpandedItems(prev => ({ ...prev, [key]: true }));
      return;
    }
    setExpandedItems(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // Check if a sub-item is active
  const isSubItemActive = (section: string, label: string): boolean => {
    if (section === 'Manage users' && label === 'All users' && currentView === 'users') return true;
    if (section === 'Manage users' && label === 'Manage licenses' && currentView === 'licenses') return true;
    if (section === 'Manage users' && label === 'License requests' && currentView === 'license-requests') return true;
    if (section === 'Manage users' && label === 'Manage groups' && currentView === 'manage-groups') return true;
    if (section === 'Insights and reporting' && label === 'User adoption funnel' && currentView === 'user-adoption-funnel') return true;
    if (section === 'Manage courses' && label === 'All courses' && currentView === 'all-courses') return true;
    if (section === 'Manage courses' && label === 'Custom courses' && (currentView === 'custom-courses' || currentView === 'create-course')) return true;
    if (section === 'Manage courses' && label === 'Imported courses' && currentView === 'imported-courses') return true;
    if (section === 'Manage courses' && label === 'All Learning paths' && currentView === 'all-learning-paths') return true;
    if (section === 'Manage courses' && label === 'All Assessment' && currentView === 'all-assessment') return true;
    if (section === 'Assigned learning' && label === 'Assignments' && currentView === 'assignments') return true;
    if (section === 'Assigned learning' && label === 'Auto-assign rules' && currentView === 'auto-assign-rules') return true;
    if (section === 'Settings' && label === 'Roles & Permissions' && currentView === 'roles-permissions') return true;
    return false;
  };

  interface SubItem {
    label: string;
    count?: string;
    action?: () => void;
    hasNotification?: boolean;
    notificationCount?: number;
    badge?: string;
  }

  const renderExpandableSection = (title: string, iconPath: string, iconViewBox: string, subItems: SubItem[]) => {
    const isExpanded = expandedItems[title] && !isCollapsed;

    return (
      <div className="flex flex-col py-[4px]">
        {/* Menu item header */}
        <button
          className="flex items-center cursor-pointer transition-colors hover:bg-[#f6f7f9] w-full"
          style={{ gap: isCollapsed ? '0px' : '24px', padding: isCollapsed ? '11px 0' : '11px 16px', justifyContent: isCollapsed ? 'center' : 'flex-start' }}
          onClick={() => toggleExpanded(title)}
          title={isCollapsed ? title : undefined}
        >
          <MenuIcon path={iconPath} viewBox={iconViewBox} />
          {!isCollapsed && (
            <>
              <span className="flex-1 text-left whitespace-nowrap overflow-hidden text-ellipsis" style={{ fontFamily: 'var(--font-family-bold)', fontSize: '16px', lineHeight: '1.2', color: '#2a2b3f' }}>
                {title}
              </span>
              <ChevronIcon isExpanded={isExpanded} />
            </>
          )}
        </button>

        {/* Sub-items */}
        {isExpanded && (
          <div className="flex flex-col pt-[8px] pb-[16px]">
            {subItems.map((item, idx) => (
              <button
                key={idx}
                className="flex items-center cursor-pointer transition-colors w-full"
                style={{
                  backgroundColor: isSubItemActive(title, item.label) ? '#ede8f5' : '#f6f7f9',
                  padding: '12px 16px 12px 32px',
                  gap: '24px',
                }}
                onClick={item.action}
                onMouseEnter={(e) => {
                  if (!isSubItemActive(title, item.label)) {
                    e.currentTarget.style.backgroundColor = '#ecedf2';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isSubItemActive(title, item.label)) {
                    e.currentTarget.style.backgroundColor = '#f6f7f9';
                  }
                }}
              >
                <div className="flex flex-1 items-start gap-[8px] min-w-0 overflow-hidden">
                  <span
                    className="overflow-hidden text-ellipsis whitespace-nowrap"
                    style={{
                      fontFamily: isSubItemActive(title, item.label) ? 'var(--font-family-bold)' : 'var(--font-family-regular)',
                      fontSize: '16px',
                      lineHeight: '1.6',
                      color: isSubItemActive(title, item.label) ? '#6d28d9' : '#2a2b3f',
                    }}
                  >
                    {item.label}
                  </span>
                  {item.badge && (
                    <span
                      className="flex items-center gap-[4px] px-[8px] py-[4px] rounded-[4px] shrink-0"
                      style={{ backgroundColor: '#e9eaf2', fontFamily: 'var(--font-family-bold)', fontSize: '12px', color: '#2a2b3f', letterSpacing: '0.2px', lineHeight: '1.2' }}
                    >
                      <svg fill="none" viewBox="0 0 8.75 9.82105" className="w-[9px] h-[10px]">
                        <path d={SVG.flame} fill="#33364A" />
                      </svg>
                      {item.badge}
                    </span>
                  )}
                  {item.hasNotification && item.notificationCount && item.notificationCount > 0 && (
                    <div className="w-[8px] h-[8px] rounded-full shrink-0 mt-[8px]" style={{ backgroundColor: 'var(--color-destructive)' }} />
                  )}
                </div>
                {item.count && (
                  <span
                    className="shrink-0 whitespace-nowrap"
                    style={{ fontFamily: 'var(--font-family-regular)', fontSize: '16px', lineHeight: '1.6', color: '#2a2b3f' }}
                  >
                    ({item.count})
                  </span>
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div
      className="bg-white border-r h-full overflow-y-auto flex flex-col transition-all duration-300 shrink-0"
      style={{ width: isCollapsed ? '56px' : '312px', borderColor: '#d1d2e0' }}
    >
      {/* Header */}
      <div className="flex flex-col shrink-0" style={{ borderBottom: '1px solid #d1d2e0' }}>
        {/* Collapse/Expand button row */}
        <div className="flex items-center justify-end px-[16px] pt-[16px]">
          <button
            className="cursor-pointer size-[24px] flex items-center justify-center hover:bg-[#f6f7f9] rounded transition-colors"
            onClick={() => setIsCollapsed(!isCollapsed)}
            title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            <svg
              fill="none"
              viewBox="0 0 14.623 14.3839"
              className="w-[15px] h-[14px] transition-transform duration-300"
              style={{ transform: isCollapsed ? 'rotate(180deg)' : 'rotate(0deg)' }}
            >
              <path d={SVG.arrowLeft} fill="#2A2B3F" />
            </svg>
          </button>
        </div>

        {/* Logo + Title */}
        <div className="flex items-end gap-[8px] px-[16px] pb-[32px] pt-[16px]">
          {/* Udemy Logo */}
          <div className="h-[34px] w-[28px] relative shrink-0 overflow-hidden">
            <div className="absolute flex h-[34px] items-center justify-center left-[5.59px] top-0 w-[17.538px]">
              <div className="-scale-y-100 rotate-180">
                <div className="h-[34px] relative w-[17.538px]">
                  <div className="absolute inset-[0_0_70.22%_0]">
                    <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.5375 10.1253">
                      <path d={SVG.logoTop} fill="#A435F0" />
                    </svg>
                  </div>
                  <div className="absolute inset-[42.28%_0_0_0]">
                    <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.5375 19.624">
                      <path d={SVG.logoBottom} fill="#2A2B3F" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Title text - only in expanded */}
          {!isCollapsed && (
            <span
              className="flex-1 min-w-0 whitespace-nowrap"
              style={{ fontFamily: 'var(--font-family-bold)', fontSize: '24px', lineHeight: '1.2', color: '#2a2b3f' }}
            >
              Admin tools
            </span>
          )}
        </div>
      </div>

      {/* Menu items */}
      <nav className="flex flex-col pt-[16px] overflow-x-hidden">
        {/* Overview - standalone */}
        <div className="flex flex-col py-[4px]">
          <button
            className="flex items-center cursor-pointer transition-colors hover:bg-[#f6f7f9] w-full"
            style={{
              gap: isCollapsed ? '0px' : '24px',
              padding: isCollapsed ? '11px 0' : '11px 16px',
              justifyContent: isCollapsed ? 'center' : 'flex-start',
            }}
            onClick={() => {
              if (isCollapsed) setIsCollapsed(false);
              onNavigateToOverview?.();
            }}
            title={isCollapsed ? 'Overview' : undefined}
          >
            <MenuIcon path={SVG.overview} viewBox="0 0 17 11" />
            {!isCollapsed && (
              <span
                className="flex-1 text-left whitespace-nowrap"
                style={{
                  fontFamily: 'var(--font-family-bold)',
                  fontSize: '16px',
                  lineHeight: '1.2',
                  color: currentView === 'overview' ? '#6d28d9' : '#2a2b3f',
                }}
              >
                Overview
              </span>
            )}
          </button>
        </div>

        {/* Manage users */}
        {renderExpandableSection("Manage users", SVG.manageUsers, "0 0 20.4035 14.6155", [
          { label: "All users", count: totalUsers.toLocaleString(), action: () => onNavigateToUsers('All') },
          { label: "Licensed users", count: licensedUsers.toLocaleString() },
          { label: "Pending invitations", count: "0" },
          { label: "Deactivated users", count: "0" },
          { label: "License requests", action: onNavigateToLicenseRequests, hasNotification: true, notificationCount: pendingRequestsCount },
          { label: "Manage groups", action: onNavigateToManageGroups },
          { label: "Manage licenses", action: onNavigateToLicenses },
          { label: "License pools", badge: "Beta" },
        ])}

        {/* Insights and reporting */}
        {renderExpandableSection("Insights and reporting", SVG.insights, "0 0 15 15", [
          { label: "Skills insights" },
          { label: "User adoption funnel", action: onNavigateToUserAdoptionFunnel },
          { label: "User activity" },
          { label: "Course insights" },
          { label: "Path insights" },
          { label: "Badge insights" },
          { label: "Ratings and reviews" },
          { label: "Learner feedback" },
          { label: "Data export reports" },
        ])}

        {/* Manage courses */}
        {renderExpandableSection("Manage courses", SVG.manageCourses, "0 0 19 17", [
          { label: "All courses", action: onNavigateToAllCourses },
          { label: "Custom courses", action: onNavigateToCustomCourses },
          { label: "Imported courses", action: onNavigateToImportedCourses },
          { label: "Course updates" },
          { label: "All Learning paths", action: onNavigateToAllLearningPaths },
          { label: "All Assessment", action: onNavigateToAllAssessment },
          { label: "Custom categories" },
        ])}

        {/* Assigned learning */}
        {renderExpandableSection("Assigned learning", SVG.assignedLearning, "0 0 17 19", [
          { label: "Assignments", action: onNavigateToAssignments },
          { label: "Auto-assign rules", action: onNavigateToAutoAssignRules },
        ])}

        {/* Settings */}
        {renderExpandableSection("Settings", SVG.settings, "0 0 17.0865 17.0865", [
          { label: "Roles & Permissions", action: onNavigateToRolesPermissions },
          { label: "Customize appearance" },
          { label: "Email domain access" },
          { label: "Single sign-on (SSO)" },
          { label: "Provisioning (SCIM)" },
          { label: "API" },
          { label: "Integrations" },
          { label: "LMS/LXP integrations" },
          { label: "Custom error message" },
        ])}

        {/* Resources - standalone */}
        <div className="flex flex-col py-[4px]">
          <button
            className="flex items-center cursor-pointer transition-colors hover:bg-[#f6f7f9] w-full"
            style={{
              gap: isCollapsed ? '0px' : '24px',
              padding: isCollapsed ? '11px 0' : '11px 16px',
              justifyContent: isCollapsed ? 'center' : 'flex-start',
            }}
            title={isCollapsed ? 'Resources' : undefined}
          >
            <MenuIcon path={SVG.resources} viewBox="0 0 17 17" />
            {!isCollapsed && (
              <span
                className="flex-1 text-left whitespace-nowrap"
                style={{ fontFamily: 'var(--font-family-bold)', fontSize: '16px', lineHeight: '1.2', color: '#2a2b3f' }}
              >
                Resources
              </span>
            )}
          </button>
        </div>
      </nav>
    </div>
  );
}
