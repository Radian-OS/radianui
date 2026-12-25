"use client"

import * as React from "react"
import { motion, useAnimationFrame, useMotionValue } from "motion/react"
import { cn } from "@/lib/utils"
import { IconSlot } from "@/registry/icon/icon-library"
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion"
import { Badge, BadgeDot } from "@/components/ui/badge"
import { Button, IconButton } from "@/components/ui/button"
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card"
import {
	type ChartConfig,
	ChartContainer,
	ChartTooltip,
	ChartTooltipContent,
} from "@/registry/ui/chart"
import { Divider } from "@/registry/ui/divider"
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input, InputWrapper } from "@/components/ui/input"
import {
	NavigationMenu,
	NavigationMenuContent,
	NavigationMenuItem,
	NavigationMenuLink,
	NavigationMenuList,
	NavigationMenuTrigger,
	navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import { Progress } from "@/registry/ui/progress"
import { ScrollArea, ScrollBar } from "@/registry/ui/scroll-area"
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/registry/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
	Tooltip,
	TooltipContent,
	TooltipTrigger,
} from "@/components/ui/tooltip"

const MotionButton = motion.create(Button)

function RadianLogo({ className }: { className?: string }) {
	const gradId = React.useId()

	return (
		<svg
			width="92"
			height="25"
			viewBox="0 0 92 25"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
			className={cn("shrink-0 select-none", className)}
			aria-label="Radian">
			<path
				d="M18.3333 0H6.66667C2.98477 0 0 2.98477 0 6.66667V18.3333C0 22.0152 2.98477 25 6.66667 25H18.3333C22.0152 25 25 22.0152 25 18.3333V6.66667C25 2.98477 22.0152 0 18.3333 0Z"
				fill={`url(#${gradId})`}
			/>
			<path
				d="M18.0325 13.4941C18.2616 13.9724 18.06 14.5683 17.9116 15.0516C17.63 15.8616 17.1475 16.5741 16.515 17.1474C16.2016 17.4433 15.8666 17.7024 15.4825 17.9074C13.915 18.7824 11.8291 18.7608 10.2825 17.8524C9.64414 17.4733 8.77664 16.9208 9.26914 16.0733C9.45248 15.7999 9.71581 15.4908 10.0475 15.5308C10.2783 15.5624 10.475 15.8058 10.66 15.9583C11.1391 16.3699 11.6758 16.6141 12.34 16.7391C13.3425 16.9174 14.4166 16.6208 15.1958 15.9724C15.8108 15.4541 16.2241 14.7516 16.3633 13.9491C16.4133 13.6733 16.4433 13.2816 16.6758 13.1291C17.06 12.8883 17.8116 13.0808 18.0291 13.4874L18.0316 13.4924L18.0325 13.4941Z"
				fill="white"
			/>
			<path
				d="M21.6236 8.82617C21.7727 8.8595 21.7344 9.19783 21.6536 9.327C21.5119 9.55117 21.0302 9.86784 20.0027 10.382C15.5094 12.4678 11.4011 13.9128 5.75191 15.4212C5.02191 15.6162 4.47941 15.6653 4.07524 15.6653C3.67108 15.6653 2.96191 15.5278 3.48524 15.1762C4.00858 14.8245 4.24524 14.6862 4.41191 14.5887C6.44108 13.4595 6.34441 12.6503 7.04691 10.5812C8.06774 7.22117 12.0727 5.67367 15.2019 7.12034C16.3386 7.62784 17.0577 8.527 18.2786 8.83283C18.9677 9.007 19.9561 8.992 20.6794 8.91617C20.9669 8.9195 21.3377 8.762 21.6227 8.82617H21.6236ZM10.6111 12.3428C11.8611 11.8953 13.3352 11.4012 14.3794 10.9995C14.7019 10.8745 15.0027 10.7812 15.3361 10.6245C15.4827 10.5545 15.6211 10.4478 15.7711 10.2962C16.2377 9.7945 14.9327 9.06367 14.5577 8.86283C12.0327 7.5395 9.05274 9.21534 8.70441 11.9995C8.64274 12.5862 8.86524 12.832 9.44191 12.7037C9.84191 12.6178 10.2519 12.467 10.6036 12.3445L10.6102 12.342L10.6111 12.3428Z"
				fill="white"
			/>
			<path
				d="M6.68764 20.4084C6.68764 20.4409 6.67764 20.4726 6.65848 20.4993C6.63931 20.5259 6.61181 20.5459 6.58098 20.5568L6.30514 20.6476C6.21848 20.6768 6.14014 20.7251 6.07514 20.7901C6.01098 20.8551 5.96181 20.9334 5.93348 21.0201L5.83764 21.2943C5.82681 21.3251 5.80681 21.3518 5.78014 21.3701C5.76014 21.3843 5.73681 21.3943 5.71264 21.3976C5.68848 21.4009 5.66348 21.3993 5.64014 21.3918C5.61681 21.3843 5.59598 21.3709 5.57848 21.3534C5.56098 21.3359 5.54848 21.3143 5.54098 21.2909L5.44848 21.0151C5.41848 20.9284 5.36848 20.8501 5.30181 20.7868C5.23764 20.7209 5.15848 20.6701 5.07098 20.6401L4.79514 20.5476C4.76431 20.5376 4.73681 20.5184 4.71764 20.4918C4.69848 20.4651 4.68848 20.4326 4.68848 20.4001C4.68848 20.3676 4.69848 20.3351 4.71764 20.3084C4.73681 20.2809 4.76514 20.2609 4.79681 20.2509L5.07098 20.1584C5.15931 20.1284 5.23931 20.0784 5.30431 20.0118C5.37014 19.9468 5.42098 19.8676 5.45098 19.7801L5.54181 19.5084C5.55014 19.4776 5.56931 19.4501 5.59431 19.4309C5.62014 19.4101 5.65181 19.3993 5.68514 19.3984C5.71764 19.3984 5.75014 19.4068 5.77764 19.4251C5.80514 19.4426 5.82681 19.4693 5.83764 19.5001L5.93014 19.7801C5.96014 19.8676 6.01098 19.9468 6.07681 20.0118C6.14181 20.0784 6.22098 20.1284 6.30848 20.1584L6.58264 20.2551C6.61348 20.2651 6.64014 20.2843 6.65931 20.3109C6.67848 20.3393 6.68764 20.3734 6.68598 20.4076L6.68764 20.4084Z"
				fill="#18191B"
				fillOpacity="0.2"
			/>
			<path
				d="M9.16275 22.1293C9.16275 22.1526 9.15525 22.1759 9.14108 22.1951C9.12691 22.2143 9.10691 22.2293 9.08441 22.2368L8.88441 22.3026C8.82191 22.3234 8.76441 22.3593 8.71775 22.4059C8.67108 22.4526 8.63608 22.5101 8.61525 22.5726L8.54608 22.7718C8.53775 22.7943 8.52358 22.8134 8.50441 22.8268C8.49025 22.8368 8.47275 22.8443 8.45525 22.8468C8.43775 22.8493 8.41941 22.8476 8.40275 22.8426C8.38608 22.8368 8.37025 22.8276 8.35775 22.8151C8.34525 22.8026 8.33608 22.7868 8.33025 22.7701L8.26358 22.5701C8.24191 22.5068 8.20525 22.4501 8.15691 22.4043C8.11025 22.3559 8.05275 22.3201 7.98941 22.2976L7.78941 22.2309C7.76691 22.2243 7.74691 22.2093 7.73275 22.1909C7.71858 22.1718 7.71191 22.1484 7.71191 22.1243C7.71191 22.1001 7.71941 22.0776 7.73275 22.0576C7.74691 22.0376 7.76691 22.0234 7.79025 22.0159L7.98941 21.9493C8.05358 21.9276 8.11108 21.8918 8.15858 21.8426C8.20691 21.7959 8.24275 21.7384 8.26525 21.6751L8.33108 21.4784C8.33691 21.4559 8.35108 21.4359 8.36941 21.4218C8.38858 21.4068 8.41108 21.3984 8.43525 21.3984C8.45941 21.3984 8.48275 21.4043 8.50275 21.4176C8.52275 21.4301 8.53858 21.4493 8.54608 21.4718L8.61358 21.6751C8.63525 21.7384 8.67191 21.7959 8.72025 21.8426C8.76691 21.8909 8.82441 21.9276 8.88858 21.9493L9.08775 22.0193C9.11025 22.0259 9.12941 22.0401 9.14275 22.0593C9.15691 22.0801 9.16358 22.1043 9.16191 22.1293H9.16275Z"
				fill="#18191B"
				fillOpacity="0.2"
			/>
			<path
				d="M19.9875 2.92844C19.9875 2.95344 19.9792 2.97844 19.965 2.99927C19.95 3.0201 19.9292 3.0351 19.905 3.04344L19.6908 3.11427C19.6233 3.13677 19.5625 3.17427 19.5125 3.22427C19.4625 3.27427 19.425 3.3351 19.4025 3.4026L19.3283 3.6151C19.32 3.63844 19.3042 3.65927 19.2842 3.67427C19.2683 3.6851 19.2508 3.6926 19.2317 3.69594C19.2125 3.69844 19.1933 3.6976 19.1758 3.69094C19.1575 3.6851 19.1417 3.6751 19.1275 3.66094C19.1142 3.6476 19.1042 3.63094 19.0983 3.6126L19.0267 3.39927C19.0033 3.33177 18.9642 3.27094 18.9125 3.22177C18.8625 3.17094 18.8017 3.13177 18.7342 3.10844L18.52 3.03677C18.4958 3.02927 18.475 3.01427 18.46 2.99344C18.445 2.9726 18.4375 2.9476 18.4375 2.9226C18.4375 2.8976 18.4458 2.8726 18.46 2.85177C18.475 2.83094 18.4967 2.8151 18.5217 2.8076L18.7342 2.73594C18.8025 2.7126 18.865 2.67427 18.915 2.6226C18.9658 2.5726 19.005 2.51094 19.0283 2.44344L19.0992 2.23344C19.1058 2.20927 19.12 2.18844 19.14 2.17344C19.16 2.1576 19.185 2.14844 19.2108 2.14844C19.2367 2.14844 19.2617 2.1551 19.2825 2.16927C19.3042 2.1826 19.3208 2.20344 19.3292 2.2276L19.4008 2.44427C19.4242 2.51177 19.4633 2.57344 19.515 2.62344C19.565 2.6751 19.6267 2.71427 19.695 2.73677L19.9075 2.81177C19.9317 2.81927 19.9525 2.83427 19.9667 2.8551C19.9817 2.8776 19.9883 2.90344 19.9875 2.9301V2.92844Z"
				fill="#18191B"
				fillOpacity="0.2"
			/>
			<path
				d="M21.5321 20.9485C21.5279 20.9644 21.5187 20.9785 21.5062 20.9885C21.4937 20.9985 21.4779 21.0052 21.4612 21.006L21.3162 21.0144C21.2704 21.0169 21.2262 21.0302 21.1871 21.0535C21.1479 21.076 21.1137 21.1077 21.0887 21.146L21.0071 21.266C20.9979 21.2794 20.9846 21.2894 20.9696 21.2952C20.9579 21.2994 20.9454 21.301 20.9337 21.2994C20.9212 21.2977 20.9096 21.2935 20.8996 21.2869C20.8896 21.2802 20.8804 21.271 20.8746 21.2602C20.8687 21.2494 20.8654 21.2377 20.8646 21.2252L20.8554 21.0802C20.8521 21.0344 20.8379 20.9902 20.8137 20.951C20.7912 20.911 20.7596 20.8769 20.7212 20.8502L20.5996 20.7702C20.5862 20.761 20.5754 20.7485 20.5696 20.7335C20.5637 20.7185 20.5629 20.701 20.5671 20.6852C20.5712 20.6694 20.5804 20.6552 20.5929 20.6444C20.6062 20.6335 20.6221 20.6277 20.6387 20.6269L20.7829 20.6177C20.8296 20.6152 20.8746 20.601 20.9146 20.5769C20.9546 20.5544 20.9896 20.5227 21.0154 20.4844L21.0946 20.3652C21.1029 20.351 21.1154 20.3402 21.1304 20.3344C21.1454 20.3277 21.1629 20.326 21.1787 20.331C21.1946 20.3352 21.2087 20.3435 21.2196 20.356C21.2304 20.3685 21.2379 20.3835 21.2387 20.4002L21.2471 20.5477C21.2504 20.5935 21.2646 20.6385 21.2879 20.6785C21.3104 20.7194 21.3421 20.7535 21.3812 20.7794L21.5012 20.8619C21.5146 20.8702 21.5254 20.8835 21.5312 20.8985C21.5371 20.9144 21.5371 20.9327 21.5312 20.9485H21.5321Z"
				fill="#18191B"
				fillOpacity="0.2"
			/>
			<path
				d="M4.45576 3.235C4.46409 3.24917 4.46742 3.26583 4.46576 3.28167C4.46409 3.29833 4.45742 3.31333 4.44659 3.32583L4.34992 3.43417C4.31992 3.46833 4.29742 3.50917 4.28576 3.55333C4.27409 3.5975 4.27242 3.64333 4.28159 3.68833L4.30909 3.83083C4.31242 3.84667 4.30992 3.86333 4.30326 3.87833C4.29826 3.88917 4.29076 3.89917 4.28076 3.90667C4.27076 3.91417 4.25992 3.92 4.24742 3.9225C4.23576 3.925 4.22326 3.925 4.21076 3.92167C4.19909 3.91833 4.18826 3.9125 4.17909 3.90417L4.06992 3.80833C4.03492 3.77833 3.99409 3.75667 3.94909 3.74583C3.90492 3.73333 3.85826 3.73167 3.81242 3.74L3.66992 3.76917C3.65409 3.7725 3.63742 3.77083 3.62242 3.76417C3.60742 3.7575 3.59492 3.74583 3.58659 3.73167C3.57826 3.7175 3.57492 3.70083 3.57659 3.685C3.57826 3.66833 3.58492 3.6525 3.59659 3.64083L3.69242 3.5325C3.72326 3.4975 3.74492 3.45583 3.75659 3.41083C3.76909 3.36583 3.77076 3.31917 3.76242 3.27417L3.73409 3.13417C3.72992 3.11833 3.73159 3.1025 3.73742 3.0875C3.74326 3.0725 3.75409 3.05917 3.76909 3.05083C3.78326 3.0425 3.79909 3.03833 3.81576 3.03917C3.83242 3.03917 3.84826 3.04583 3.86076 3.05667L3.97076 3.155C4.00576 3.185 4.04742 3.20667 4.09242 3.21833C4.13742 3.23083 4.18409 3.2325 4.22909 3.22417L4.37242 3.1975C4.38826 3.19417 4.40492 3.19583 4.41909 3.2025C4.43492 3.21 4.44742 3.2225 4.45492 3.2375L4.45576 3.235Z"
				fill="#18191B"
				fillOpacity="0.2"
			/>
			<path
				d="M85.1262 13.5554V19.5479H82.7158V9.32067H85.0196V11.0585H85.1395C85.3747 10.4859 85.7498 10.0309 86.2647 9.69354C86.7841 9.35618 87.4255 9.1875 88.189 9.1875C88.8948 9.1875 89.5096 9.33842 90.0334 9.64027C90.5616 9.94212 90.97 10.3793 91.2585 10.952C91.5515 11.5246 91.6958 12.2193 91.6913 13.036V19.5479H89.281V13.4089C89.281 12.7253 89.1034 12.1904 88.7483 11.8042C88.3976 11.4181 87.9116 11.225 87.2901 11.225C86.8684 11.225 86.4933 11.3182 86.1649 11.5046C85.8408 11.6866 85.5856 11.9507 85.3991 12.297C85.2172 12.6432 85.1262 13.0627 85.1262 13.5554Z"
				fill="var(--color-fg)"
			/>
			<path
				d="M75.0806 19.7543C74.4325 19.7543 73.8488 19.6389 73.3295 19.4081C72.8145 19.1729 72.4062 18.8266 72.1043 18.3694C71.8069 17.9122 71.6582 17.3485 71.6582 16.6782C71.6582 16.1011 71.7647 15.6239 71.9778 15.2466C72.1909 14.8693 72.4816 14.5675 72.85 14.3411C73.2185 14.1147 73.6335 13.9438 74.0952 13.8284C74.5613 13.7085 75.0429 13.622 75.54 13.5687C76.1393 13.5066 76.6254 13.4511 76.9982 13.4023C77.3711 13.349 77.6419 13.2691 77.8105 13.1626C77.9837 13.0516 78.0702 12.8807 78.0702 12.6499V12.6099C78.0702 12.1083 77.9215 11.7199 77.6241 11.4447C77.3267 11.1695 76.8983 11.0319 76.339 11.0319C75.7487 11.0319 75.2804 11.1606 74.9341 11.4181C74.5923 11.6755 74.3615 11.9796 74.2417 12.3303L71.9911 12.0107C72.1687 11.3892 72.4616 10.8699 72.87 10.4526C73.2784 10.0309 73.7778 9.71573 74.3682 9.5071C74.9585 9.29403 75.6111 9.1875 76.3257 9.1875C76.8184 9.1875 77.3089 9.24521 77.7972 9.36062C78.2855 9.47603 78.7316 9.6669 79.1356 9.93324C79.5395 10.1951 79.8635 10.5525 80.1077 11.0052C80.3563 11.458 80.4806 12.024 80.4806 12.7031V19.5479H78.1634V18.143H78.0835C77.9371 18.4271 77.7306 18.6934 77.4643 18.942C77.2024 19.1862 76.8717 19.3837 76.4722 19.5346C76.0771 19.6811 75.6133 19.7543 75.0806 19.7543ZM75.7065 17.9832C76.1903 17.9832 76.6098 17.8878 76.9649 17.6969C77.32 17.5016 77.593 17.2441 77.7839 16.9245C77.9792 16.6049 78.0769 16.2565 78.0769 15.8792V14.674C78.0014 14.7362 77.8727 14.7939 77.6907 14.8471C77.5131 14.9004 77.3134 14.947 77.0914 14.9869C76.8695 15.0269 76.6498 15.0624 76.4323 15.0935C76.2148 15.1246 76.0261 15.1512 75.8663 15.1734C75.5067 15.2222 75.1849 15.3021 74.9008 15.4131C74.6167 15.5241 74.3926 15.6794 74.2283 15.8792C74.0641 16.0745 73.982 16.3275 73.982 16.6382C73.982 17.0821 74.144 17.4173 74.468 17.6436C74.7921 17.87 75.2049 17.9832 75.7065 17.9832Z"
				fill="var(--color-fg)"
			/>
			<path
				d="M67.4355 19.5455V9.31827H69.8458V19.5455H67.4355ZM68.6473 7.86674C68.2655 7.86674 67.9371 7.74023 67.6618 7.48722C67.3866 7.22976 67.249 6.92125 67.249 6.5617C67.249 6.19771 67.3866 5.8892 67.6618 5.63619C67.9371 5.37873 68.2655 5.25 68.6473 5.25C69.0335 5.25 69.3619 5.37873 69.6327 5.63619C69.9079 5.8892 70.0455 6.19771 70.0455 6.5617C70.0455 6.92125 69.9079 7.22976 69.6327 7.48722C69.3619 7.74023 69.0335 7.86674 68.6473 7.86674Z"
				fill="var(--color-fg)"
			/>
			<path
				d="M59.6083 19.7224C58.8049 19.7224 58.0858 19.516 57.451 19.1032C56.8162 18.6903 56.3146 18.0911 55.9462 17.3054C55.5778 16.5197 55.3936 15.5653 55.3936 14.4423C55.3936 13.3059 55.58 12.3471 55.9529 11.5659C56.3302 10.7802 56.8384 10.1876 57.4776 9.78809C58.1168 9.38414 58.8293 9.18217 59.615 9.18217C60.2142 9.18217 60.7069 9.28427 61.0931 9.48846C61.4793 9.68821 61.7856 9.93013 62.012 10.2142C62.2384 10.4939 62.4137 10.758 62.538 11.0066H62.6379V5.90625H65.0549V19.5426H62.6845V17.9313H62.538C62.4137 18.1799 62.2339 18.444 61.9987 18.7236C61.7634 18.9988 61.4527 19.2341 61.0665 19.4294C60.6803 19.6247 60.1942 19.7224 59.6083 19.7224ZM60.2808 17.7449C60.7913 17.7449 61.2263 17.6072 61.5858 17.332C61.9454 17.0524 62.2184 16.664 62.4048 16.1668C62.5913 15.6697 62.6845 15.0904 62.6845 14.429C62.6845 13.7676 62.5913 13.1927 62.4048 12.7045C62.2228 12.2162 61.9521 11.8366 61.5925 11.5659C61.2374 11.2951 60.8002 11.1597 60.2808 11.1597C59.7437 11.1597 59.2954 11.2995 58.9358 11.5792C58.5763 11.8588 58.3055 12.245 58.1235 12.7377C57.9415 13.2305 57.8505 13.7942 57.8505 14.429C57.8505 15.0682 57.9415 15.6386 58.1235 16.1402C58.3099 16.6373 58.5829 17.0302 58.9425 17.3187C59.3065 17.6028 59.7526 17.7449 60.2808 17.7449Z"
				fill="var(--color-fg)"
			/>
			<path
				d="M48.1763 19.7543C47.5282 19.7543 46.9445 19.6389 46.4252 19.4081C45.9102 19.1729 45.5019 18.8266 45.2 18.3694C44.9026 17.9122 44.7539 17.3485 44.7539 16.6782C44.7539 16.1011 44.8604 15.6239 45.0735 15.2466C45.2866 14.8693 45.5773 14.5675 45.9458 14.3411C46.3142 14.1147 46.7292 13.9438 47.1909 13.8284C47.657 13.7085 48.1386 13.622 48.6357 13.5687C49.235 13.5066 49.7211 13.4511 50.0939 13.4023C50.4668 13.349 50.7376 13.2691 50.9062 13.1626C51.0794 13.0516 51.1659 12.8807 51.1659 12.6499V12.6099C51.1659 12.1083 51.0172 11.7199 50.7198 11.4447C50.4224 11.1695 49.9941 11.0319 49.4347 11.0319C48.8444 11.0319 48.3761 11.1606 48.0298 11.4181C47.688 11.6755 47.4572 11.9796 47.3374 12.3303L45.0868 12.0107C45.2644 11.3892 45.5574 10.8699 45.9657 10.4526C46.3741 10.0309 46.8735 9.71573 47.4639 9.5071C48.0542 9.29403 48.7068 9.1875 49.4214 9.1875C49.9142 9.1875 50.4047 9.24521 50.8929 9.36062C51.3812 9.47603 51.8273 9.6669 52.2313 9.93324C52.6352 10.1951 52.9593 10.5525 53.2034 11.0052C53.452 11.458 53.5763 12.024 53.5763 12.7031V19.5479H51.2591V18.143H51.1792C51.0328 18.4271 50.8263 18.6934 50.56 18.942C50.2981 19.1862 49.9674 19.3837 49.5679 19.5346C49.1729 19.6811 48.709 19.7543 48.1763 19.7543ZM48.8022 17.9832C49.286 17.9832 49.7055 17.8878 50.0606 17.6969C50.4158 17.5016 50.6887 17.2441 50.8796 16.9245C51.0749 16.6049 51.1726 16.2565 51.1726 15.8792V14.674C51.0971 14.7362 50.9684 14.7939 50.7864 14.8471C50.6088 14.9004 50.4091 14.947 50.1871 14.9869C49.9652 15.0269 49.7455 15.0624 49.528 15.0935C49.3105 15.1246 49.1218 15.1512 48.962 15.1734C48.6025 15.2222 48.2806 15.3021 47.9965 15.4131C47.7124 15.5241 47.4883 15.6794 47.324 15.8792C47.1598 16.0745 47.0777 16.3275 47.0777 16.6382C47.0777 17.0821 47.2397 17.4173 47.5637 17.6436C47.8878 17.87 48.3006 17.9832 48.8022 17.9832Z"
				fill="var(--color-fg)"
			/>
			<path
				d="M33.333 19.5426V5.90625H38.4466C39.4942 5.90625 40.3731 6.08825 41.0834 6.45224C41.798 6.81623 42.3374 7.3267 42.7013 7.98366C43.0698 8.63619 43.254 9.39746 43.254 10.2675C43.254 11.142 43.0676 11.901 42.6947 12.5447C42.3263 13.1839 41.7825 13.6788 41.0634 14.0295C40.3443 14.3757 39.4609 14.5488 38.4134 14.5488H34.7712V12.498H38.0804C38.693 12.498 39.1946 12.4137 39.5852 12.245C39.9759 12.0719 40.2644 11.8211 40.4508 11.4926C40.6417 11.1597 40.7371 10.7513 40.7371 10.2675C40.7371 9.78365 40.6417 9.37083 40.4508 9.02903C40.2599 8.68279 39.9692 8.4209 39.5786 8.24334C39.1879 8.06135 38.6841 7.97035 38.0671 7.97035H35.8033V19.5426H33.333ZM40.3776 13.3636L43.7534 19.5426H40.9968L37.6809 13.3636H40.3776Z"
				fill="var(--color-fg)"
			/>
			<defs>
				<linearGradient
					id={gradId}
					x1="12.5"
					y1="0"
					x2="12.5"
					y2="25"
					gradientUnits="userSpaceOnUse">
					<stop stopColor="var(--color-primary)" />
					<stop offset="1" stopColor="var(--color-primary-border)" />
				</linearGradient>
			</defs>
		</svg>
	)
}

const ROADMAP_ITEMS = [
	{
		id: "OND-142",
		title: "API v3 GraphQL Gateway",
		team: "Platform",
		owner: "Maya Lin",
		avatar:
			"https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@v1.0.2/packages/uncompressed-avatars/src/1.png",
		initials: "ML",
		status: "In Progress" as const,
		progress: 72,
		window: "May 2 – May 18",
		offset: "10%",
		span: "48%",
	},
	{
		id: "OND-139",
		title: "Realtime Sync Engine",
		team: "Core",
		owner: "Devon Brooks",
		avatar:
			"https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@v1.0.2/packages/uncompressed-avatars/src/2.png",
		initials: "DB",
		status: "On Track" as const,
		progress: 88,
		window: "May 6 – May 24",
		offset: "24%",
		span: "52%",
	},
	{
		id: "OND-135",
		title: "Role-Based Access Control",
		team: "Security",
		owner: "Sora Takahashi",
		avatar:
			"https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@v1.0.2/packages/uncompressed-avatars/src/8.png",
		initials: "ST",
		status: "At Risk" as const,
		progress: 45,
		window: "May 10 – Jun 2",
		offset: "38%",
		span: "42%",
	},
	{
		id: "OND-128",
		title: "Webhook Replay Inspector",
		team: "Integrations",
		owner: "Liam Chen",
		avatar:
			"https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@v1.0.2/packages/uncompressed-avatars/src/6.png",
		initials: "LC",
		status: "Shipped" as const,
		progress: 100,
		window: "Apr 24 – May 8",
		offset: "4%",
		span: "34%",
	},
]

const BRAND_LOGOS = [
	{
		name: "Linear",
		light:
			"https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@main/packages/brand-logos/src/light/neutral/productivity-work/wordmark/linear.svg",
		dark: "https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@main/packages/brand-logos/src/dark/neutral/productivity-work/wordmark/linear.svg",
	},
	{
		name: "GitHub",
		light:
			"https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@main/packages/brand-logos/src/light/neutral/development/wordmark/github.svg",
		dark: "https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@main/packages/brand-logos/src/dark/neutral/development/wordmark/github.svg",
	},
	{
		name: "PayPal",
		light:
			"https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@main/packages/brand-logos/src/light/neutral/finance-payments/wordmark/paypal.svg",
		dark: "https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@main/packages/brand-logos/src/dark/neutral/finance-payments/wordmark/paypal.svg",
	},
	{
		name: "Airtable",
		light:
			"https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@main/packages/brand-logos/src/light/neutral/productivity-work/wordmark/airtable.svg",
		dark: "https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@main/packages/brand-logos/src/dark/neutral/productivity-work/wordmark/airtable.svg",
	},
	{
		name: "ClickUp",
		light:
			"https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@main/packages/brand-logos/src/light/neutral/productivity-work/wordmark/clickup.svg",
		dark: "https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@main/packages/brand-logos/src/dark/neutral/productivity-work/wordmark/clickup.svg",
	},
	{
		name: "Next.js",
		light:
			"https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@main/packages/brand-logos/src/light/neutral/frameworks/wordmark/nextjs.svg",
		dark: "https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@main/packages/brand-logos/src/dark/neutral/frameworks/wordmark/nextjs.svg",
	},
	{
		name: "VS Code",
		light:
			"https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@main/packages/brand-logos/src/light/neutral/technology/wordmark/vs-code.svg",
		dark: "https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@main/packages/brand-logos/src/dark/neutral/technology/wordmark/vs-code.svg",
	},
]

const TRIAGE_ITEMS = [
	{
		id: "TR-401",
		title: "Safari 18 WebSocket reconnect loop",
		source: "GitHub",
		priority: "Urgent" as const,
	},
	{
		id: "TR-402",
		title: "Add CSV export to cycle velocity chart",
		source: "Slack",
		priority: "High" as const,
	},
	{
		id: "TR-403",
		title: "Keyboard shortcut for quick milestone jump",
		source: "Linear",
		priority: "Normal" as const,
	},
]

const CYCLE_CARDS = [
	{
		name: "Cycle 18 • Platform",
		dates: "May 4 – May 18",
		progress: 82,
		issues: "18 / 22 done",
		status: "On Track" as const,
	},
	{
		name: "Cycle 18 • Growth",
		dates: "May 4 – May 18",
		progress: 64,
		issues: "9 / 14 done",
		status: "Active" as const,
	},
	{
		name: "Cycle 18 • Mobile",
		dates: "May 4 – May 18",
		progress: 48,
		issues: "6 / 12 done",
		status: "At Risk" as const,
	},
]

const VELOCITY_DATA = [
	{ week: "W1", planned: 24, shipped: 22 },
	{ week: "W2", planned: 28, shipped: 26 },
	{ week: "W3", planned: 30, shipped: 29 },
	{ week: "W4", planned: 34, shipped: 33 },
	{ week: "W5", planned: 36, shipped: 35 },
]

const VELOCITY_CONFIG: ChartConfig = {
	planned: {
		label: "Planned",
		color: "var(--color-fg-tertiary)",
	},
	shipped: {
		label: "Shipped",
		color: "var(--color-primary)",
	},
}

const METRICS = [
	{ value: "40+", label: "Developer tools" },
	{ value: "12k+", label: "Developers using the platform" },
	{ value: "250k+", label: "Tools used" },
	{ value: "99.9%", label: "Platform uptime" },
]

const CASE_STUDIES = [
	{
		company: "Writing code",
		industry: "Snippets",
		title: "Keep snippets, commands and useful references within reach.",
		metricValue: "40+",
		metricLabel: "ready-to-use tools",
	},
	{
		company: "Debugging issues",
		industry: "Validation",
		title: "Find errors, validate data and troubleshoot faster.",
		metricValue: "2.4x",
		metricLabel: "faster troubleshooting",
	},
	{
		company: "Testing APIs",
		industry: "Endpoints",
		title: "Inspect requests and responses without the extra hassle.",
		metricValue: "99.9%",
		metricLabel: "reliable uptime",
	},
]

const PRICING_TIERS = [
	{
		name: "Free",
		price: "$0",
		period: "free forever",
		description: "For solo developers getting started.",
		cta: "Start for free",
		popular: false,
		features: [
			"40+ core developer tools",
			"Unlimited JSON & code formatting",
			"Local snippet storage",
			"Basic API request testing",
			"Community support",
		],
	},
	{
		name: "Team",
		price: "$10",
		period: "per member / month",
		description: "For developers who ship every day.",
		cta: "Start a free trial",
		popular: true,
		features: [
			"Everything in Free",
			"Cloud-synced snippet collections",
			"Saved API environments & headers",
			"Shareable debug links",
			"Regex & payload history",
		],
	},
	{
		name: "Business",
		price: "$18",
		period: "per member / month",
		description: "For engineering teams working together.",
		cta: "Start a free trial",
		popular: false,
		features: [
			"Everything in Team",
			"Single sign-on (SAML)",
			"Shared team snippet libraries",
			"Role-based access controls",
			"Priority support",
		],
	},
	{
		name: "Enterprise",
		price: "Custom",
		period: "annual contract",
		description: "For large organisations with security reviews.",
		cta: "Talk to sales",
		popular: false,
		features: [
			"Everything in Business",
			"Audit log and data residency",
			"A dedicated success manager",
			"Custom contract and invoicing",
			"99.9% uptime SLA",
		],
	},
]

const FAQ_ITEMS = [
	{
		value: "tools",
		question: "What tools are included?",
		answer:
			"You get 40+ everyday utilities including a JSON formatter, API tester, regex tester, snippet manager, encoders, diff checker and more.",
	},
	{
		value: "free",
		question: "Is the platform free to use?",
		answer:
			"Yes. All core formatting, validation, debugging and API testing tools are free to use with no time limit.",
	},
	{
		value: "account",
		question: "Do I need an account to use the tools?",
		answer:
			"No. You can run formatters, validators and testers right away without signing up. Create an account only if you want to sync snippets across devices.",
	},
	{
		value: "snippets",
		question: "Can I save my code snippets?",
		answer:
			"Yes. Save frequently used commands, queries and code snippets with tags and instant search so they are always within reach.",
	},
	{
		value: "languages",
		question: "Which programming languages are supported?",
		answer:
			"We support JSON, TypeScript, JavaScript, Python, Go, SQL, HTML, CSS, YAML, Markdown and common shell formats.",
	},
]

const CHANGELOG_RELEASES = [
	{
		date: "Sep 22, 2026",
		badge: "v 3.0",
		status: "Improved",
		title: "JSON Formatter",
		description:
			"Spot invalid syntax with clearer errors and improved validation. Navigate complex JSON structures and catch issues early.",
	},
	{
		date: "Sep 15, 2026",
		badge: "v 2.14",
		status: "New",
		title: "API Tester",
		description:
			"Configure custom request headers with greater flexibility. Test auth, content types and inspect responses in one place.",
	},
	{
		date: "Sep 8, 2026",
		badge: "v 2.13",
		status: "New",
		title: "Snippet Manager",
		description:
			"Organize your saved code snippets with custom tags and quickly find specific functions, examples or reusable code using the improved search experience.",
	},
	{
		date: "Aug 28, 2026",
		badge: "v 2.12",
		status: "New",
		title: "Regex Tester",
		description:
			"Test regular expressions as you type with instant match results. Experiment and refine patterns without re-running code.",
	},
]

const WORKFLOW_STEPS = [
	{ id: "workflow-collect", label: "Format & validate" },
	{ id: "workflow-plan", label: "Test APIs" },
	{ id: "workflow-track", label: "Save snippets" },
	{ id: "workflow-ship", label: "Debug issues" },
] as const

function CopyIcon({ className }: { className?: string }) {
	return (
		<svg
			viewBox="0 0 16 16"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
			className={cn("size-3.5 shrink-0", className)}
			aria-hidden="true">
			<rect
				x="5.5"
				y="5.5"
				width="8"
				height="8"
				rx="1.5"
				stroke="currentColor"
				strokeWidth="1.25"
			/>
			<path
				d="M10.5 5.5V4C10.5 3.17157 9.82843 2.5 9 2.5H4C3.17157 2.5 2.5 3.17157 2.5 4V9C2.5 9.82843 3.17157 10.5 4 10.5H5.5"
				stroke="currentColor"
				strokeWidth="1.25"
				strokeLinecap="round"
			/>
		</svg>
	)
}

function SubtleGridBackdrop() {
	const patternId = React.useId()
	return (
		<svg
			aria-hidden="true"
			className="pointer-events-none absolute inset-0 h-full w-full [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_90%)]">
			<defs>
				<pattern
					id={patternId}
					width="16"
					height="16"
					patternUnits="userSpaceOnUse">
					<path
						d="M 16 0 L 0 0 0 16"
						fill="none"
						stroke="var(--color-border)"
						strokeOpacity="0.65"
						strokeWidth="0.75"
					/>
				</pattern>
			</defs>
			<rect width="100%" height="100%" fill={`url(#${patternId})`} />
		</svg>
	)
}

function Keycap({
	children,
	className,
}: {
	children: React.ReactNode
	className?: string
}) {
	return (
		<kbd
			className={cn(
				"border-border/80 bg-fill1 text-fg-secondary inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-sm border px-1 font-mono text-[10px] leading-none font-medium whitespace-nowrap shadow-[0_1px_0_0_var(--color-soft)]",
				className
			)}>
			{children}
		</kbd>
	)
}

function NavPromoVisual({
	kind,
}: {
	kind: "radian" | "download" | "help" | "docs" | "stories"
}) {
	return (
		<div className="bg-fill2/60 border-soft relative flex min-h-[126px] flex-1 items-end justify-center overflow-hidden rounded-lg border px-3 pt-4 pb-0">
			{kind === "radian" && (
				<div className="bg-elevation-level1 border-border/80 w-full rounded-t-lg border border-b-0 shadow-[0_8px_20px_-8px_rgba(0,0,0,0.12)]">
					<div className="border-soft bg-fill1/60 flex items-center justify-between border-b px-2.5 py-1.5">
						<div className="flex items-center gap-1">
							<span className="bg-fill4 size-1.5 rounded-full" />
							<span className="bg-fill4 size-1.5 rounded-full" />
							<span className="bg-fill4 size-1.5 rounded-full" />
						</div>
						<span className="text-fg-tertiary font-mono text-[9px]">
							radian · v3.0
						</span>
					</div>
					<div className="flex flex-col gap-1.5 p-2.5 font-mono text-[10px]">
						<div className="flex items-center justify-between">
							<span className="text-fg font-medium">api-response.json</span>
							<span className="text-success-text text-[9px]">Valid</span>
						</div>
						<div className="text-fg-secondary truncate text-[9px]">
							<span className="text-fg">&quot;tools&quot;</span>:{" "}
							<span className="text-info-text">42</span>,{" "}
							<span className="text-fg">&quot;fast&quot;</span>:{" "}
							<span className="text-success-text">true</span>
						</div>
					</div>
				</div>
			)}

			{kind === "download" && (
				<div className="bg-elevation-level1 border-border/80 w-full rounded-t-lg border border-b-0 p-2.5 shadow-[0_8px_20px_-8px_rgba(0,0,0,0.12)]">
					<div className="flex items-center justify-between">
						<div className="flex items-center gap-2">
							<span className="bg-primary text-primary-fg inline-flex size-6 items-center justify-center rounded-md">
								<IconSlot slot="laptop" className="size-3.5" />
							</span>
							<div className="flex flex-col leading-tight">
								<span className="text-fg text-[11px] font-medium">
									Radian.dmg
								</span>
								<span className="text-fg-tertiary font-mono text-[9px]">
									Apple Silicon · 18 MB
								</span>
							</div>
						</div>
					</div>
					<div className="bg-fill2 mt-2.5 h-1 w-full overflow-hidden rounded-full">
						<div className="bg-primary h-full w-3/4 rounded-full" />
					</div>
				</div>
			)}

			{kind === "help" && (
				<div className="bg-elevation-level1 border-border/80 w-full rounded-t-lg border border-b-0 p-2.5 shadow-[0_8px_20px_-8px_rgba(0,0,0,0.12)]">
					<div className="border-soft bg-fill1/70 text-fg-tertiary flex items-center justify-between rounded-md border px-2 py-1 text-[10px]">
						<span className="inline-flex items-center gap-1.5">
							<IconSlot slot="search" className="size-3" />
							<span>Search guides...</span>
						</span>
						<Keycap className="h-3.5 min-w-3.5 text-[8px]">/</Keycap>
					</div>
					<div className="mt-2 flex flex-col gap-1 text-[10px]">
						<div className="flex items-center justify-between">
							<span className="text-fg truncate font-medium">
								Keyboard shortcuts
							</span>
							<IconSlot
								slot="right"
								className="text-fg-tertiary size-3 shrink-0"
							/>
						</div>
						<div className="text-fg-secondary flex items-center justify-between">
							<span className="truncate">Sync snippet libraries</span>
							<IconSlot
								slot="right"
								className="text-fg-tertiary size-3 shrink-0"
							/>
						</div>
					</div>
				</div>
			)}

			{kind === "docs" && (
				<div className="bg-elevation-level1 border-border/80 w-full rounded-t-lg border border-b-0 shadow-[0_8px_20px_-8px_rgba(0,0,0,0.12)]">
					<div className="border-soft bg-fill1/60 flex items-center gap-1.5 border-b px-2.5 py-1.5 font-mono text-[9px]">
						<span className="bg-primary size-1.5 rounded-full" />
						<span className="text-fg font-medium">cli-reference.mdx</span>
					</div>
					<div className="flex flex-col gap-1 p-2.5 font-mono text-[10px]">
						<span className="text-fg-tertiary">$ npx radian format</span>
						<span className="text-success-text truncate">
							✓ 14 files validated (9ms)
						</span>
					</div>
				</div>
			)}

			{kind === "stories" && (
				<div className="bg-elevation-level1 border-border/80 w-full rounded-t-lg border border-b-0 p-2.5 shadow-[0_8px_20px_-8px_rgba(0,0,0,0.12)]">
					<div className="flex items-center justify-between text-[9px]">
						<span className="text-fg-tertiary font-mono">SEP 22</span>
						<span className="bg-primary/12 text-primary-text rounded-xs px-1.5 py-0.5 font-mono font-medium">
							v 3.0
						</span>
					</div>
					<p className="text-fg mt-1.5 text-[11px] leading-snug font-medium">
						Sub-millisecond JSON parser
					</p>
					<p className="text-fg-tertiary mt-0.5 text-[10px]">
						3 min read · Engineering
					</p>
				</div>
			)}
		</div>
	)
}

const HERO_SIDEBAR_TOOLS = [
	{ label: "JSON Formatter", icon: "code" as const, shortcut: "⌘1" },
	{ label: "API Client", icon: "globe" as const, shortcut: "⌘2" },
	{ label: "Regex Tester", icon: "search" as const, shortcut: "⌘3" },
	{ label: "Snippets", icon: "file-code" as const, shortcut: "⌘4" },
	{ label: "JWT Decoder", icon: "lock" as const, shortcut: "⌘5" },
] as const

const HERO_RECENT_FILES = [
	{ name: "api-response.json", active: true, size: "1.2 KB" },
	{ name: "webhook-event.json", active: false, size: "840 B" },
	{ name: "auth-tokens.http", active: false, size: "412 B" },
] as const

function HeroWorkbenchVisual() {
	const [activeTool, setActiveTool] = React.useState("JSON Formatter")
	const [userExpanded, setUserExpanded] = React.useState(true)
	const [featuresExpanded, setFeaturesExpanded] = React.useState(true)
	const [copied, setCopied] = React.useState(false)
	const [formattedTick, setFormattedTick] = React.useState(false)

	const handleCopy = () => {
		setCopied(true)
		window.setTimeout(() => setCopied(false), 1400)
	}

	const handleFormat = () => {
		setFormattedTick(true)
		window.setTimeout(() => setFormattedTick(false), 1100)
	}

	return (
		<div className="border-border/80 bg-elevation-level1 flex h-[470px] w-full flex-col overflow-hidden rounded-t-2xl border border-b-0 shadow-[0_24px_64px_-24px_rgba(0,0,0,0.22)] lg:h-[622px]">
			{/* Top Window Chrome */}
			<div className="border-soft bg-fill1/75 flex h-11 shrink-0 items-center justify-between gap-3 border-b px-3.5">
				{/* Left: Window Dots + Breadcrumb */}
				<div className="flex min-w-0 items-center gap-2.5">
					<div
						className="flex shrink-0 items-center gap-1.5"
						aria-hidden="true">
						<span className="border-alpha bg-fill4/90 size-2.5 rounded-full border" />
						<span className="border-alpha bg-fill4/90 size-2.5 rounded-full border" />
						<span className="border-alpha bg-fill4/90 size-2.5 rounded-full border" />
					</div>
					<span className="bg-soft hidden h-3.5 w-px sm:inline-block" />
					<IconSlot
						slot="left-panel"
						className="text-fg-tertiary hidden size-3.5 shrink-0 md:inline-block"
					/>
					<div className="flex min-w-0 items-center gap-1 text-xs">
						<span className="text-fg-tertiary hidden truncate sm:inline">
							Workspace
						</span>
						<span className="text-fg-tertiary hidden sm:inline">/</span>
						<span className="text-fg inline-flex min-w-0 items-center gap-1.5 font-mono font-medium">
							<span className="text-primary text-[10px] font-semibold">
								{"{}"}
							</span>
							<span className="truncate">api-response.json</span>
						</span>
					</div>
				</div>

				{/* Center: Search Trigger */}
				<div className="border-border/80 bg-bg text-fg-tertiary rounded-control-md hidden h-7 w-full max-w-[240px] items-center justify-between border px-2.5 text-xs shadow-2xs lg:flex">
					<span className="inline-flex items-center gap-1.5 truncate">
						<IconSlot slot="search" className="size-3.5 shrink-0" />
						<span className="truncate">Search tools...</span>
					</span>
					<span className="flex shrink-0 items-center gap-0.5">
						<Keycap>⌘</Keycap>
						<Keycap>K</Keycap>
					</span>
				</div>

				{/* Right: View Switch + Primary Format Button */}
				<div className="flex shrink-0 items-center gap-2">
					<div className="border-soft bg-bg hidden h-7 items-center rounded-md border p-0.5 text-[11px] sm:inline-flex">
						<span className="bg-fill2 text-fg rounded-sm px-2 py-0.5 font-medium">
							Split
						</span>
						<span className="text-fg-tertiary px-2 py-0.5">Tree</span>
					</div>
					<Button
						size="xs"
						variant="strong"
						color="primary"
						onClick={handleFormat}>
						<IconSlot slot={formattedTick ? "check" : "sparkles"} />
						{formattedTick ? "Formatted" : "Format"}
					</Button>
				</div>
			</div>

			{/* Main Workbench Area */}
			<div className="flex min-h-0 flex-1">
				{/* Left Sidebar */}
				<aside className="border-soft bg-fill1/45 hidden w-[216px] shrink-0 flex-col justify-between border-r p-2.5 md:flex">
					<div className="flex flex-col gap-4">
						<div className="flex flex-col gap-0.5">
							<span className="text-fg-tertiary px-2.5 pt-1 pb-1.5 text-[10px] font-medium tracking-wider uppercase">
								Tools
							</span>
							{HERO_SIDEBAR_TOOLS.map((tool) => {
								const isActive = tool.label === activeTool
								return (
									<Button
										key={tool.label}
										type="button"
										variant="ghost"
										color="neutral"
										size="xs"
										onClick={() => setActiveTool(tool.label)}
										className={cn(
											"relative h-8 w-full justify-between rounded-lg border px-2.5 text-xs font-normal",
											isActive
												? "border-border/80 bg-elevation-level1 text-fg hover:bg-elevation-level1 font-medium shadow-2xs"
												: "text-fg-secondary hover:bg-fill2/70 hover:text-fg border-transparent"
										)}>
										<span className="flex min-w-0 items-center gap-2">
											{isActive && (
												<span
													aria-hidden="true"
													className="bg-primary absolute top-1/2 left-0 h-3.5 w-0.5 -translate-y-1/2 rounded-r-full"
												/>
											)}
											<IconSlot
												slot={tool.icon}
												className={cn(
													"size-3.5 shrink-0",
													isActive ? "text-primary" : "text-fg-tertiary"
												)}
											/>
											<span className="truncate">{tool.label}</span>
										</span>
										<span className="text-fg-tertiary font-mono text-[10px]">
											{tool.shortcut}
										</span>
									</Button>
								)
							})}
						</div>

						<div className="flex flex-col gap-0.5">
							<span className="text-fg-tertiary px-2.5 pb-1 text-[10px] font-medium tracking-wider uppercase">
								Recent
							</span>
							{HERO_RECENT_FILES.map((file) => (
								<div
									key={file.name}
									className={cn(
										"flex items-center justify-between rounded-md px-2.5 py-1.5 text-[11px]",
										file.active
											? "bg-fill2/80 text-fg font-medium"
											: "text-fg-secondary"
									)}>
									<span className="flex min-w-0 items-center gap-2">
										<span
											className={cn(
												"size-1.5 shrink-0 rounded-full",
												file.active ? "bg-primary" : "bg-fill4"
											)}
										/>
										<span className="truncate font-mono">{file.name}</span>
									</span>
									<span className="text-fg-tertiary ml-2 shrink-0 font-mono text-[10px] tabular-nums">
										{file.size}
									</span>
								</div>
							))}
						</div>
					</div>

					<div className="border-soft bg-elevation-level1/90 flex items-center justify-between rounded-lg border px-2.5 py-2 text-[11px]">
						<div className="flex flex-col">
							<span className="text-fg font-medium">Schema check</span>
							<span className="text-fg-tertiary text-[10px]">
								Draft 2020-12
							</span>
						</div>
						<Badge variant="soft" color="success" size="sm">
							On
						</Badge>
					</div>
				</aside>

				{/* Main Split Workspace */}
				<div className="divide-soft bg-bg grid min-w-0 flex-1 grid-cols-1 divide-y sm:grid-cols-2 sm:divide-x sm:divide-y-0">
					{/* Left Pane: Input · Raw */}
					<div className="flex min-h-0 min-w-0 flex-col">
						<div className="border-soft bg-fill1/35 flex h-9 shrink-0 items-center justify-between border-b px-3.5">
							<div className="flex items-center gap-2">
								<span className="text-fg text-xs font-medium">Input · Raw</span>
								<span className="bg-fill2 text-fg-tertiary rounded-xs px-1.5 py-0.5 font-mono text-[10px]">
									10 lines
								</span>
							</div>
							<span className="text-fg-tertiary font-mono text-[11px] tabular-nums">
								412 B
							</span>
						</div>

						<div className="flex min-h-0 flex-1 overflow-hidden font-mono text-[11px] leading-[26px] lg:text-xs lg:leading-[30px]">
							{/* Line Gutter */}
							<div
								aria-hidden="true"
								className="border-soft/70 bg-fill1/20 text-fg-tertiary/65 flex w-9 shrink-0 flex-col border-r py-3 pr-2.5 text-right tabular-nums select-none">
								{[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((n) => (
									<span
										key={n}
										className={cn(n === 4 && "text-fg font-medium")}>
										{n}
									</span>
								))}
							</div>

							{/* Raw Unformatted JSON Code */}
							<div className="flex min-w-0 flex-1 flex-col py-3">
								<div className="truncate px-3.5">
									<span className="text-fg-tertiary">{"{"}</span>
									<span className="text-fg">&quot;status&quot;</span>
									<span className="text-fg-tertiary">:</span>
									<span className="text-primary-text">&quot;ok&quot;</span>
									<span className="text-fg-tertiary">,</span>
									<span className="text-fg">&quot;workspace&quot;</span>
									<span className="text-fg-tertiary">:</span>
									<span className="text-primary-text">
										&quot;preview-15&quot;
									</span>
									<span className="text-fg-tertiary">,</span>
								</div>
								<div className="truncate px-3.5">
									<span className="text-fg">&quot;requestId&quot;</span>
									<span className="text-fg-tertiary">:</span>
									<span className="text-primary-text">
										&quot;req_9f2a8c&quot;
									</span>
									<span className="text-fg-tertiary">,</span>
									<span className="text-fg">&quot;latencyMs&quot;</span>
									<span className="text-fg-tertiary">:</span>
									<span className="text-info-text">12</span>
									<span className="text-fg-tertiary">,</span>
								</div>
								<div className="truncate px-3.5">
									<span className="text-fg">&quot;endpoint&quot;</span>
									<span className="text-fg-tertiary">:</span>
									<span className="text-primary-text">
										&quot;/v1/tools/format&quot;
									</span>
									<span className="text-fg-tertiary">,</span>
								</div>
								{/* Active cursor line */}
								<div className="bg-fill1/80 flex items-center truncate px-3.5">
									<span className="text-fg">&quot;user&quot;</span>
									<span className="text-fg-tertiary">:{"{"}</span>
									<span className="text-fg">&quot;id&quot;</span>
									<span className="text-fg-tertiary">:</span>
									<span className="text-primary-text">&quot;usr_41&quot;</span>
									<span
										aria-hidden="true"
										className="bg-primary mx-px inline-block h-3.5 w-[1.5px] shrink-0"
									/>
									<span className="text-fg-tertiary">,</span>
									<span className="text-fg">&quot;role&quot;</span>
									<span className="text-fg-tertiary">:</span>
									<span className="text-primary-text">&quot;admin&quot;</span>
									<span className="text-fg-tertiary">,</span>
								</div>
								<div className="truncate px-3.5">
									<span className="text-fg">&quot;scopes&quot;</span>
									<span className="text-fg-tertiary">:[</span>
									<span className="text-primary-text">&quot;read&quot;</span>
									<span className="text-fg-tertiary">,</span>
									<span className="text-primary-text">&quot;write&quot;</span>
									<span className="text-fg-tertiary">,</span>
									<span className="text-primary-text">&quot;deploy&quot;</span>
									<span className="text-fg-tertiary">]{"}"},</span>
								</div>
								<div className="truncate px-3.5">
									<span className="text-fg">&quot;features&quot;</span>
									<span className="text-fg-tertiary">:{"{"}</span>
									<span className="text-fg">&quot;formatter&quot;</span>
									<span className="text-fg-tertiary">:</span>
									<span className="text-success-text">true</span>
									<span className="text-fg-tertiary">,</span>
								</div>
								<div className="truncate px-3.5">
									<span className="text-fg">&quot;apiClient&quot;</span>
									<span className="text-fg-tertiary">:</span>
									<span className="text-success-text">true</span>
									<span className="text-fg-tertiary">,</span>
									<span className="text-fg">&quot;snippets&quot;</span>
									<span className="text-fg-tertiary">:</span>
									<span className="text-info-text">48</span>
									<span className="text-fg-tertiary">{"}"},</span>
								</div>
								<div className="truncate px-3.5">
									<span className="text-fg">&quot;meta&quot;</span>
									<span className="text-fg-tertiary">:{"{"}</span>
									<span className="text-fg">&quot;indent&quot;</span>
									<span className="text-fg-tertiary">:</span>
									<span className="text-info-text">2</span>
									<span className="text-fg-tertiary">,</span>
									<span className="text-fg">&quot;encoding&quot;</span>
									<span className="text-fg-tertiary">:</span>
									<span className="text-primary-text">&quot;utf-8&quot;</span>
									<span className="text-fg-tertiary">,</span>
								</div>
								<div className="truncate px-3.5">
									<span className="text-fg">&quot;validated&quot;</span>
									<span className="text-fg-tertiary">:</span>
									<span className="text-success-text">true</span>
									<span className="text-fg-tertiary">{"}}"}</span>
								</div>
							</div>
						</div>
					</div>

					{/* Right Pane: Output · Validated */}
					<div className="flex min-h-0 min-w-0 flex-col">
						<div className="border-soft bg-fill1/35 flex h-9 shrink-0 items-center justify-between gap-2 border-b px-3.5">
							<span className="text-fg truncate text-xs font-medium">
								Output · Validated
							</span>
							<div className="flex shrink-0 items-center gap-1.5">
								<Badge variant="soft" color="success" size="sm">
									<BadgeDot className="bg-success" />
									Valid · 12ms
								</Badge>
								<IconButton
									type="button"
									variant="outline"
									color="neutral"
									size="xs"
									onClick={handleCopy}
									className="border-soft bg-elevation-level1 size-6"
									aria-label="Copy formatted JSON">
									{copied ? (
										<IconSlot
											slot="check"
											className="text-success-text size-3"
										/>
									) : (
										<CopyIcon className="size-3" />
									)}
								</IconButton>
							</div>
						</div>

						<div className="flex-1 overflow-hidden px-4 py-3 font-mono text-[11px] leading-[26px] lg:text-xs lg:leading-[30px]">
							<div className="flex flex-col">
								<div className="flex items-center gap-1.5">
									<IconSlot
										slot="down"
										className="text-fg-tertiary size-3 shrink-0"
									/>
									<span className="text-fg-tertiary">{"{"}</span>
									<span className="bg-fill1 text-fg-tertiary ml-1 rounded-xs px-1 text-[10px]">
										6 keys
									</span>
								</div>

								<div className="border-border/60 ml-1.5 flex flex-col border-l pl-4">
									<div className="truncate">
										<span className="text-fg">&quot;status&quot;</span>
										<span className="text-fg-tertiary">: </span>
										<span className="text-primary-text">&quot;ok&quot;</span>
										<span className="text-fg-tertiary">,</span>
									</div>
									<div className="truncate">
										<span className="text-fg">&quot;workspace&quot;</span>
										<span className="text-fg-tertiary">: </span>
										<span className="text-primary-text">
											&quot;preview-15&quot;
										</span>
										<span className="text-fg-tertiary">,</span>
									</div>
									<div className="truncate">
										<span className="text-fg">&quot;requestId&quot;</span>
										<span className="text-fg-tertiary">: </span>
										<span className="text-primary-text">
											&quot;req_9f2a8c&quot;
										</span>
										<span className="text-fg-tertiary">,</span>
									</div>
									<div className="truncate">
										<span className="text-fg">&quot;latencyMs&quot;</span>
										<span className="text-fg-tertiary">: </span>
										<span className="text-info-text tabular-nums">12</span>
										<span className="text-fg-tertiary">,</span>
									</div>

									{/* Collapsible user object */}
									<div
										role="button"
										tabIndex={0}
										onClick={() => setUserExpanded((prev) => !prev)}
										onKeyDown={(e) => {
											if (e.key === "Enter" || e.key === " ") {
												e.preventDefault()
												setUserExpanded((prev) => !prev)
											}
										}}
										className="hover:bg-fill1/70 -ml-3.5 flex cursor-pointer items-center gap-1 rounded-xs pr-2">
										<IconSlot
											slot={userExpanded ? "down" : "right"}
											className="text-fg-tertiary size-3 shrink-0"
										/>
										<span className="text-fg">&quot;user&quot;</span>
										<span className="text-fg-tertiary">
											: {userExpanded ? "{" : "{ ... },"}
										</span>
										<span className="text-fg-tertiary/80 ml-1 text-[10px]">
											3 keys
										</span>
									</div>
									{userExpanded && (
										<>
											<div className="border-border/60 ml-1.5 flex flex-col border-l pl-4">
												<div className="truncate">
													<span className="text-fg">&quot;id&quot;</span>
													<span className="text-fg-tertiary">: </span>
													<span className="text-primary-text">
														&quot;usr_41&quot;
													</span>
													<span className="text-fg-tertiary">,</span>
												</div>
												<div className="truncate">
													<span className="text-fg">&quot;role&quot;</span>
													<span className="text-fg-tertiary">: </span>
													<span className="text-primary-text">
														&quot;admin&quot;
													</span>
													<span className="text-fg-tertiary">,</span>
												</div>
												<div className="truncate">
													<span className="text-fg">&quot;scopes&quot;</span>
													<span className="text-fg-tertiary">: [</span>
													<span className="text-primary-text">
														&quot;read&quot;
													</span>
													<span className="text-fg-tertiary">, </span>
													<span className="text-primary-text">
														&quot;write&quot;
													</span>
													<span className="text-fg-tertiary">]</span>
													<span className="text-fg-tertiary/80 ml-1.5 text-[10px]">
														[3]
													</span>
												</div>
											</div>
											<div className="text-fg-tertiary">{"},"}</div>
										</>
									)}

									{/* Collapsible features object */}
									<div
										role="button"
										tabIndex={0}
										onClick={() => setFeaturesExpanded((prev) => !prev)}
										onKeyDown={(e) => {
											if (e.key === "Enter" || e.key === " ") {
												e.preventDefault()
												setFeaturesExpanded((prev) => !prev)
											}
										}}
										className="hover:bg-fill1/70 -ml-3.5 flex cursor-pointer items-center gap-1 rounded-xs pr-2">
										<IconSlot
											slot={featuresExpanded ? "down" : "right"}
											className="text-fg-tertiary size-3 shrink-0"
										/>
										<span className="text-fg">&quot;features&quot;</span>
										<span className="text-fg-tertiary">
											: {featuresExpanded ? "{" : "{ ... }"}
										</span>
										<span className="text-fg-tertiary/80 ml-1 text-[10px]">
											3 keys
										</span>
									</div>
									{featuresExpanded && (
										<>
											<div className="border-border/60 ml-1.5 flex flex-col border-l pl-4">
												<div className="truncate">
													<span className="text-fg">&quot;formatter&quot;</span>
													<span className="text-fg-tertiary">: </span>
													<span className="text-success-text">true</span>
													<span className="text-fg-tertiary">,</span>
												</div>
												<div className="truncate">
													<span className="text-fg">&quot;apiClient&quot;</span>
													<span className="text-fg-tertiary">: </span>
													<span className="text-success-text">true</span>
													<span className="text-fg-tertiary">,</span>
												</div>
												<div className="truncate">
													<span className="text-fg">&quot;snippets&quot;</span>
													<span className="text-fg-tertiary">: </span>
													<span className="text-info-text tabular-nums">
														48
													</span>
												</div>
											</div>
											<div className="text-fg-tertiary">{"}"}</div>
										</>
									)}
								</div>

								<div className="text-fg-tertiary pl-4">{"}"}</div>
							</div>
						</div>
					</div>
				</div>
			</div>

			{/* Bottom Status Bar */}
			<div className="border-soft bg-fill1/75 text-fg-secondary flex h-8 shrink-0 items-center justify-between border-t px-3.5 text-[11px]">
				<div className="flex items-center gap-3 font-mono">
					<span>UTF-8 · 2 Spaces</span>
					<span className="bg-soft hidden h-3 w-px sm:inline-block" />
					<span className="text-fg-tertiary hidden tabular-nums sm:inline">
						Ln 4, Col 22
					</span>
				</div>
				<div className="flex items-center gap-3">
					<span className="text-fg-tertiary hidden font-mono text-[10px] sm:inline">
						RFC 8259 · 0 issues
					</span>
					<span className="inline-flex items-center gap-1.5 font-medium">
						<span className="bg-primary size-1.5 rounded-full" />
						<span className="text-fg">Ready</span>
					</span>
				</div>
			</div>
		</div>
	)
}

function FeatureFormatValidateVisual() {
	return (
		<div className="border-border/80 bg-elevation-level1 relative z-10 flex h-full w-full flex-col overflow-hidden rounded-xl border shadow-[0_14px_36px_-14px_rgba(0,0,0,0.14),0_1px_2px_rgba(0,0,0,0.05)]">
			{/* Unified Mini Editor Toolbar */}
			<div className="border-soft bg-fill1/70 flex h-9 shrink-0 items-center justify-between border-b px-3.5">
				<div className="flex items-center gap-2 text-xs">
					<span className="text-primary font-mono text-[10px] font-semibold">
						{"{}"}
					</span>
					<span className="text-fg font-mono font-medium">config.json</span>
					<span className="text-fg-tertiary hidden font-mono text-[10px] sm:inline">
						· 2 spaces
					</span>
				</div>
				<span className="text-fg-tertiary font-mono text-[10px]">
					Auto-fix enabled
				</span>
			</div>

			{/* Split Diff / Formatter Panes */}
			<div className="divide-soft bg-bg grid min-h-0 flex-1 grid-cols-1 divide-y sm:grid-cols-2 sm:divide-x sm:divide-y-0">
				{/* Left Pane: Raw */}
				<div className="flex min-w-0 flex-col justify-between">
					<div className="flex flex-col">
						<div className="border-soft bg-fill1/30 flex items-center justify-between gap-2 border-b px-3 py-2">
							<span className="text-fg-secondary text-[11px] font-medium">
								Raw
							</span>
							<Badge variant="soft" color="error" size="sm">
								Missing comma · Ln 3
							</Badge>
						</div>

						<div className="flex flex-col py-2.5 font-mono text-[11px] leading-6">
							<div className="flex items-center gap-3 px-3">
								<span className="text-fg-tertiary/70 w-3 text-right tabular-nums">
									1
								</span>
								<span className="text-fg-secondary truncate">
									{`{"service":"preview15",`}
								</span>
							</div>
							<div className="flex items-center gap-3 px-3">
								<span className="text-fg-tertiary/70 w-3 text-right tabular-nums">
									2
								</span>
								<span className="text-fg-secondary truncate">
									{` "env":"production",`}
								</span>
							</div>
							<div className="border-error bg-error-accent/85 flex items-center gap-3 border-l-2 pr-3 pl-2.5">
								<span className="text-error-text w-3 text-right font-medium tabular-nums">
									3
								</span>
								<span className="text-error-text truncate font-medium">
									{` "timeout":`}
									<span className="decoration-error underline decoration-wavy underline-offset-2">
										3000
									</span>
								</span>
							</div>
							<div className="flex items-center gap-3 px-3">
								<span className="text-fg-tertiary/70 w-3 text-right tabular-nums">
									4
								</span>
								<span className="text-fg-secondary truncate">
									{` "retries":3,`}
								</span>
							</div>
							<div className="flex items-center gap-3 px-3">
								<span className="text-fg-tertiary/70 w-3 text-right tabular-nums">
									5
								</span>
								<span className="text-fg-secondary truncate">
									{` "cache":true}`}
								</span>
							</div>
						</div>
					</div>

					{/* Inline Diagnostic Footer */}
					<div className="border-soft bg-error-accent/45 text-error-text flex items-center justify-between gap-2 border-t px-3 py-1.5 font-mono text-[10px]">
						<span className="truncate">
							Expected &apos;,&apos; before &quot;retries&quot;
						</span>
						<Keycap className="border-error-border/50 bg-elevation-level1 text-error-text">
							⌘.
						</Keycap>
					</div>
				</div>

				{/* Right Pane: Formatted */}
				<div className="flex min-w-0 flex-col">
					<div className="border-soft bg-fill1/30 flex items-center justify-between gap-2 border-b px-3 py-2">
						<span className="text-fg-secondary text-[11px] font-medium">
							Formatted
						</span>
						<Badge variant="soft" color="success" size="sm">
							<IconSlot slot="check" />
							Valid JSON
						</Badge>
					</div>

					<div className="flex flex-1 flex-col justify-center px-3.5 py-2.5 font-mono text-[11px] leading-6">
						<div className="flex items-center gap-1">
							<IconSlot
								slot="down"
								className="text-fg-tertiary size-3 shrink-0"
							/>
							<span className="text-fg-tertiary">{"{"}</span>
							<span className="text-fg-tertiary/70 ml-1 text-[10px]">
								5 keys
							</span>
						</div>
						<div className="border-border/60 ml-1.5 flex flex-col border-l pl-3">
							<div className="truncate">
								<span className="text-fg">&quot;service&quot;</span>
								<span className="text-fg-tertiary">: </span>
								<span className="text-primary-text">&quot;preview15&quot;</span>
								<span className="text-fg-tertiary">,</span>
							</div>
							<div className="truncate">
								<span className="text-fg">&quot;env&quot;</span>
								<span className="text-fg-tertiary">: </span>
								<span className="text-primary-text">
									&quot;production&quot;
								</span>
								<span className="text-fg-tertiary">,</span>
							</div>
							<div className="truncate">
								<span className="text-fg">&quot;timeout&quot;</span>
								<span className="text-fg-tertiary">: </span>
								<span className="text-info-text tabular-nums">3000</span>
								<span className="bg-success-accent text-success-text ml-0.5 rounded-xs px-0.5 font-semibold">
									,
								</span>
							</div>
							<div className="truncate">
								<span className="text-fg">&quot;retries&quot;</span>
								<span className="text-fg-tertiary">: </span>
								<span className="text-info-text tabular-nums">3</span>
								<span className="text-fg-tertiary">,</span>
							</div>
							<div className="truncate">
								<span className="text-fg">&quot;cache&quot;</span>
								<span className="text-fg-tertiary">: </span>
								<span className="text-success-text">true</span>
							</div>
						</div>
						<div className="text-fg-tertiary pl-4">{"}"}</div>
					</div>
				</div>
			</div>
		</div>
	)
}

function FeatureTestEndpointsVisual() {
	return (
		<div className="border-border/80 bg-elevation-level1 relative z-10 flex h-full w-full flex-col overflow-hidden rounded-xl border shadow-[0_14px_36px_-14px_rgba(0,0,0,0.14),0_1px_2px_rgba(0,0,0,0.05)]">
			{/* Unified Request Bar */}
			<div className="border-soft bg-fill1/60 flex items-center gap-2 border-b p-2.5">
				<div className="border-border/80 bg-bg flex min-w-0 flex-1 items-center gap-2 rounded-lg border px-2 py-1">
					<Badge
						variant="strong"
						color="primary"
						size="sm"
						className="shrink-0 font-mono">
						POST
					</Badge>
					<span className="min-w-0 flex-1 truncate font-mono text-xs">
						<span className="text-fg-tertiary">https://</span>
						<span className="text-fg-secondary">api.preview15.dev</span>
						<span className="text-fg font-medium">/v1/tokens</span>
					</span>
				</div>
				<Button
					size="xs"
					variant="strong"
					color="primary"
					className="pointer-events-none shrink-0">
					Send
				</Button>
			</div>

			{/* Response Meta & Tabs Strip */}
			<div className="border-soft bg-fill1/30 flex flex-wrap items-center justify-between gap-2 border-b px-3.5 py-2">
				<div className="flex items-center gap-3 text-[11px]">
					<span className="text-fg border-primary -mb-2 border-b-2 pb-2 font-medium">
						Body
					</span>
					<span className="text-fg-tertiary">Headers (6)</span>
					<span className="text-fg-tertiary hidden sm:inline">Timing</span>
				</div>

				<div className="flex items-center gap-2.5 text-xs">
					<Badge variant="soft" color="success" size="sm">
						<BadgeDot className="bg-success" />
						200 OK
					</Badge>
					<span className="text-fg font-mono text-[11px] font-medium tabular-nums">
						24 ms
					</span>
					<span className="text-fg-tertiary font-mono text-[11px] tabular-nums">
						1.4 KB
					</span>
				</div>
			</div>

			{/* Mini Timing Breakdown + Latency Sparkline */}
			<div className="border-soft bg-bg flex items-center justify-between gap-4 border-b px-3.5 py-2">
				<div className="flex min-w-0 items-center gap-3 font-mono text-[10px]">
					<span className="text-fg-tertiary">
						DNS <span className="text-fg-secondary tabular-nums">4ms</span>
					</span>
					<span className="text-fg-tertiary">
						TLS <span className="text-fg-secondary tabular-nums">8ms</span>
					</span>
					<span className="text-fg-tertiary">
						TTFB <span className="text-primary tabular-nums">12ms</span>
					</span>
				</div>

				<svg
					viewBox="0 0 96 20"
					className="h-5 w-24 shrink-0"
					fill="none"
					aria-hidden="true">
					<path
						d="M2 15 L15 13 L28 16 L41 10 L54 12 L67 7 L80 9 L93 5 L93 19 L2 19 Z"
						fill="var(--color-primary)"
						fillOpacity="0.12"
					/>
					<path
						d="M2 15 L15 13 L28 16 L41 10 L54 12 L67 7 L80 9 L93 5"
						stroke="var(--color-primary)"
						strokeWidth="1.5"
						strokeLinecap="round"
						strokeLinejoin="round"
					/>
					<circle cx="93" cy="5" r="2" fill="var(--color-primary)" />
				</svg>
			</div>

			{/* Response Body with Gutter */}
			<div className="bg-bg flex min-h-0 flex-1 overflow-hidden font-mono text-[11px] leading-6 sm:text-xs">
				<div
					aria-hidden="true"
					className="border-soft/70 bg-fill1/20 text-fg-tertiary/65 flex w-8 shrink-0 flex-col border-r py-2.5 pr-2 text-right tabular-nums select-none">
					{[1, 2, 3, 4, 5, 6].map((n) => (
						<span key={n}>{n}</span>
					))}
				</div>
				<div className="flex min-w-0 flex-1 flex-col justify-center px-3.5 py-2.5">
					<span className="text-fg-tertiary">{"{"}</span>
					<div className="border-border/60 ml-1.5 flex flex-col border-l pl-3.5">
						<div className="truncate">
							<span className="text-fg">&quot;token&quot;</span>
							<span className="text-fg-tertiary">: </span>
							<span className="text-primary-text">
								&quot;p15_live_9a4f8c2e&quot;
							</span>
							<span className="text-fg-tertiary">,</span>
						</div>
						<div className="truncate">
							<span className="text-fg">&quot;tokenType&quot;</span>
							<span className="text-fg-tertiary">: </span>
							<span className="text-primary-text">&quot;Bearer&quot;</span>
							<span className="text-fg-tertiary">,</span>
						</div>
						<div className="truncate">
							<span className="text-fg">&quot;expiresIn&quot;</span>
							<span className="text-fg-tertiary">: </span>
							<span className="text-info-text tabular-nums">3600</span>
							<span className="text-fg-tertiary">,</span>
						</div>
						<div className="truncate">
							<span className="text-fg">&quot;scope&quot;</span>
							<span className="text-fg-tertiary">: </span>
							<span className="text-primary-text">
								&quot;endpoints:write&quot;
							</span>
						</div>
					</div>
					<span className="text-fg-tertiary">{"}"}</span>
				</div>
			</div>
		</div>
	)
}

const SNIPPET_CARDS = [
	{
		title: "Fetch with Retry",
		tag: "TypeScript",
		uses: "18×",
		line1Keyword: "const ",
		line1Rest: "res = await fetch(url, init)",
		line2: "if (!res.ok && n > 0) return retry(n - 1)",
	},
	{
		title: "Zod Schema",
		tag: "TypeScript",
		uses: "12×",
		line1Keyword: "const ",
		line1Rest: "User = z.object({ id: z.string() })",
		line2: "export type User = z.infer<typeof User>",
	},
	{
		title: "JWT Parse",
		tag: "TypeScript",
		uses: "9×",
		line1Keyword: "const ",
		line1Rest: '[, body] = token.split(".")',
		line2: "return JSON.parse(atob(body))",
	},
	{
		title: "CORS Headers",
		tag: "cURL",
		uses: "14×",
		line1Keyword: "-H ",
		line1Rest: '"Access-Control-Allow-Origin: *"',
		line2: '-H "Access-Control-Allow-Methods: GET"',
	},
] as const

function FeatureSaveReuseVisual() {
	const [selectedTitle, setSelectedTitle] = React.useState("Fetch with Retry")
	const [activeTag, setActiveTag] = React.useState<
		"All" | "TypeScript" | "cURL"
	>("All")

	return (
		<div className="border-border/80 bg-elevation-level1 relative z-10 flex h-full w-full flex-col overflow-hidden rounded-xl border shadow-[0_14px_36px_-14px_rgba(0,0,0,0.14),0_1px_2px_rgba(0,0,0,0.05)]">
			{/* Top Filter Toolbar */}
			<div className="border-soft bg-fill1/60 flex flex-wrap items-center justify-between gap-2 border-b px-3.5 py-2.5">
				<div className="border-border/80 bg-bg text-fg-tertiary rounded-control-md flex min-w-[150px] flex-1 items-center justify-between gap-2 border px-2.5 py-1 text-xs">
					<span className="inline-flex min-w-0 items-center gap-1.5">
						<IconSlot slot="search" className="size-3.5 shrink-0" />
						<span className="truncate">Filter snippets...</span>
					</span>
					<Keycap className="hidden sm:inline-flex">⌘F</Keycap>
				</div>
				<div className="flex items-center gap-1">
					{(["All", "TypeScript", "cURL"] as const).map((tag) => {
						const isActive = activeTag === tag
						return (
							<Badge
								key={tag}
								role="button"
								tabIndex={0}
								onClick={() => setActiveTag(tag)}
								onKeyDown={(e) => {
									if (e.key === "Enter" || e.key === " ") {
										e.preventDefault()
										setActiveTag(tag)
									}
								}}
								variant={isActive ? "strong" : "soft"}
								color={isActive ? "primary" : "neutral"}
								size="sm"
								className="cursor-pointer select-none">
								{tag}
							</Badge>
						)
					})}
				</div>
			</div>

			{/* 2x2 Grid of Crafted Snippet Cards */}
			<div className="bg-fill1/25 grid flex-1 grid-cols-1 gap-2.5 p-3 sm:grid-cols-2">
				{SNIPPET_CARDS.map((snippet) => {
					const isSelected = snippet.title === selectedTitle
					const isDimmed = activeTag !== "All" && snippet.tag !== activeTag
					return (
						<div
							key={snippet.title}
							role="button"
							tabIndex={0}
							onClick={() => setSelectedTitle(snippet.title)}
							onKeyDown={(e) => {
								if (e.key === "Enter" || e.key === " ") {
									e.preventDefault()
									setSelectedTitle(snippet.title)
								}
							}}
							className={cn(
								"relative flex min-w-0 cursor-pointer flex-col justify-between gap-2 rounded-lg border p-2.5 transition-all",
								isSelected
									? "border-primary/50 bg-elevation-level1 ring-primary/15 shadow-2xs ring-1"
									: "border-soft bg-elevation-level1/90 hover:border-border",
								isDimmed && "opacity-45"
							)}>
							<div className="flex items-center justify-between gap-2">
								<div className="flex min-w-0 items-center gap-1.5">
									<span
										className={cn(
											"size-1.5 shrink-0 rounded-full",
											isSelected ? "bg-primary" : "bg-fg-tertiary/60"
										)}
									/>
									<span className="text-fg truncate text-xs font-medium">
										{snippet.title}
									</span>
								</div>
								<span
									className={cn(
										"inline-flex size-5 shrink-0 items-center justify-center rounded-sm border",
										isSelected
											? "border-primary/25 bg-primary/10 text-primary"
											: "border-soft bg-fill1 text-fg-tertiary"
									)}>
									<CopyIcon className="size-3" />
								</span>
							</div>

							<div className="border-soft/80 bg-fill1/60 flex flex-col gap-0.5 rounded-md border px-2 py-1.5 font-mono text-[10px] leading-4">
								<span className="text-fg truncate">
									<span className="text-primary-text">
										{snippet.line1Keyword}
									</span>
									{snippet.line1Rest}
								</span>
								<span className="text-fg-tertiary truncate">
									{snippet.line2}
								</span>
							</div>

							<div className="flex items-center justify-between text-[10px]">
								<span className="text-fg-tertiary font-mono">
									{snippet.tag}
								</span>
								<span className="text-fg-tertiary font-mono tabular-nums">
									Used {snippet.uses}
								</span>
							</div>
						</div>
					)
				})}
			</div>
		</div>
	)
}

function FeatureInspectDebugVisual() {
	return (
		<div className="border-border/80 bg-elevation-level1 relative z-10 flex h-full w-full flex-col overflow-hidden rounded-xl border shadow-[0_14px_36px_-14px_rgba(0,0,0,0.14),0_1px_2px_rgba(0,0,0,0.05)]">
			{/* Top Regex Pattern Bar */}
			<div className="border-soft bg-fill1/60 flex items-center justify-between gap-2 border-b px-3.5 py-2.5">
				<div className="border-border/80 bg-bg flex min-w-0 flex-1 items-center justify-between gap-2 rounded-lg border px-2.5 py-1.5">
					<div className="flex min-w-0 items-center gap-0.5 font-mono text-xs">
						<span className="text-fg-tertiary mr-0.5">/</span>
						<span className="text-fg-tertiary">^</span>
						<span className="bg-primary/12 text-primary-text rounded-xs px-0.5">
							([\w.-]+)
						</span>
						<span className="text-fg">@</span>
						<span className="bg-info-accent text-info-text truncate rounded-xs px-0.5">
							{`([\\w.-]+\\.[a-z]{2,})`}
						</span>
						<span className="text-fg-tertiary">$</span>
						<span className="text-fg-tertiary ml-0.5">/</span>
					</div>
					<Badge
						variant="soft"
						color="primary"
						size="sm"
						className="shrink-0 font-mono">
						gm
					</Badge>
				</div>
			</div>

			{/* Test String Buffer */}
			<div className="border-soft bg-bg flex flex-col border-b">
				<div className="border-soft/70 bg-fill1/25 flex items-center justify-between border-b px-3.5 py-1.5 text-[11px]">
					<span className="text-fg-secondary font-medium">Test String</span>
					<div className="flex items-center gap-2">
						<span className="text-fg-tertiary font-mono text-[10px]">
							0.2 ms
						</span>
						<Badge variant="soft" color="success" size="sm">
							1 match
						</Badge>
					</div>
				</div>
				<div className="flex items-center font-mono text-sm">
					<span className="border-soft/70 bg-fill1/20 text-fg-tertiary/70 w-9 shrink-0 border-r py-4 text-center text-[11px] tabular-nums select-none">
						1
					</span>
					<div className="flex flex-wrap items-center gap-0.5 px-4 py-3.5">
						<span className="border-primary bg-primary/12 text-primary-text rounded-xs border-b-2 px-1 py-0.5 font-medium">
							dev
						</span>
						<span className="text-fg-secondary">@</span>
						<span className="border-info bg-info-accent text-info-text rounded-xs border-b-2 px-1 py-0.5 font-medium">
							preview15.io
						</span>
					</div>
				</div>
			</div>

			{/* Structured 2-Row Match Inspector */}
			<div className="bg-bg flex flex-1 flex-col justify-center">
				<div className="border-soft/70 bg-fill1/30 text-fg-tertiary grid grid-cols-[96px_1fr_auto] border-b px-3.5 py-1.5 font-mono text-[10px] tracking-wider uppercase">
					<span>Group</span>
					<span>Value</span>
					<span>Range</span>
				</div>
				<div className="divide-soft/80 divide-y text-xs">
					<div className="grid grid-cols-[96px_1fr_auto] items-center px-3.5 py-2.5">
						<span className="inline-flex items-center gap-1.5 font-mono text-[11px]">
							<span className="bg-primary size-1.5 rounded-full" />
							<span className="text-fg-secondary">Group 1</span>
						</span>
						<span className="text-fg font-mono font-medium">dev</span>
						<span className="text-fg-tertiary font-mono text-[11px] tabular-nums">
							0–3
						</span>
					</div>
					<div className="grid grid-cols-[96px_1fr_auto] items-center px-3.5 py-2.5">
						<span className="inline-flex items-center gap-1.5 font-mono text-[11px]">
							<span className="bg-info size-1.5 rounded-full" />
							<span className="text-fg-secondary">Group 2</span>
						</span>
						<span className="text-fg font-mono font-medium">preview15.io</span>
						<span className="text-fg-tertiary font-mono text-[11px] tabular-nums">
							4–16
						</span>
					</div>
				</div>
			</div>
		</div>
	)
}

const COMMAND_PALETTE_ACTIONS = [
	{
		label: "Format active JSON",
		category: "Editor",
		icon: "code" as const,
		keys: ["⌘", "⇧", "F"],
	},
	{
		label: "Send API request",
		category: "API Client",
		icon: "send" as const,
		keys: ["⌘", "↵"],
	},
	{
		label: "Copy as cURL",
		category: "Network",
		icon: "terminal" as const,
		keys: ["⌘", "C"],
	},
	{
		label: "Validate Regex",
		category: "Debugger",
		icon: "check" as const,
		keys: ["⌘", "R"],
	},
] as const

function CommandPaletteVisual() {
	const [activeIdx, setActiveIdx] = React.useState(0)

	return (
		<div className="border-border/80 bg-elevation-level1 w-full overflow-hidden rounded-2xl border shadow-[0_24px_56px_-16px_rgba(0,0,0,0.22),0_2px_6px_rgba(0,0,0,0.06)]">
			{/* Top Search Input Row */}
			<div className="border-soft flex items-center justify-between gap-2.5 border-b px-4 py-3.5">
				<div className="flex min-w-0 items-center gap-2.5">
					<IconSlot
						slot="search"
						className="text-fg-tertiary size-4 shrink-0"
					/>
					<span
						aria-hidden="true"
						className="bg-primary h-4 w-[1.5px] shrink-0 rounded-full"
					/>
					<span className="text-fg-tertiary truncate text-sm">
						Type a command or search...
					</span>
				</div>
				<Keycap>ESC</Keycap>
			</div>

			{/* Action List */}
			<div className="p-2">
				<div className="text-fg-tertiary px-2.5 pt-1 pb-1.5 text-[10px] font-medium tracking-wider uppercase">
					Quick Actions
				</div>
				<div className="flex flex-col gap-0.5">
					{COMMAND_PALETTE_ACTIONS.map((action, idx) => {
						const isActive = idx === activeIdx
						return (
							<div
								key={action.label}
								role="button"
								tabIndex={0}
								onMouseEnter={() => setActiveIdx(idx)}
								onClick={() => setActiveIdx(idx)}
								onKeyDown={(e) => {
									if (e.key === "Enter" || e.key === " ") {
										e.preventDefault()
										setActiveIdx(idx)
									}
								}}
								className={cn(
									"flex cursor-pointer items-center justify-between gap-3 rounded-lg border px-2.5 py-2 text-sm transition-colors",
									isActive
										? "border-primary/20 bg-primary/10 text-fg font-medium"
										: "text-fg-secondary border-transparent"
								)}>
								<div className="flex min-w-0 items-center gap-2.5">
									<span
										className={cn(
											"inline-flex size-6 shrink-0 items-center justify-center rounded-md border",
											isActive
												? "border-primary/25 bg-elevation-level1 text-primary shadow-2xs"
												: "border-soft bg-fill1 text-fg-tertiary"
										)}>
										<IconSlot slot={action.icon} className="size-3.5" />
									</span>
									<span className="truncate">{action.label}</span>
									<span className="text-fg-tertiary hidden text-xs font-normal sm:inline">
										{action.category}
									</span>
								</div>
								<div className="flex shrink-0 items-center gap-1">
									{action.keys.map((k) => (
										<Keycap
											key={k}
											className={
												isActive
													? "border-primary/25 bg-elevation-level1 text-fg"
													: undefined
											}>
											{k}
										</Keycap>
									))}
								</div>
							</div>
						)
					})}
				</div>
			</div>

			{/* Authentic Command Palette Footer */}
			<div className="border-soft bg-fill1/60 text-fg-tertiary flex items-center justify-between border-t px-3.5 py-2 text-[11px]">
				<div className="flex items-center gap-3">
					<span className="inline-flex items-center gap-1">
						<Keycap>↑</Keycap>
						<Keycap>↓</Keycap>
						<span>Navigate</span>
					</span>
					<span className="inline-flex items-center gap-1">
						<Keycap>↵</Keycap>
						<span>Run</span>
					</span>
				</div>
				<span className="font-mono text-[10px]">4 commands</span>
			</div>
		</div>
	)
}

const HEALTH_LATENCY_BARS = [42, 56, 38, 64, 48, 52, 74, 44, 58, 62, 46, 82]

function StoryThumbnail({ industry }: { industry: string }) {
	if (industry === "Snippets") {
		return (
			<div className="bg-fill1 border-soft relative flex h-48 w-full items-end overflow-hidden rounded-lg border pt-6 pr-0 pl-5">
				{/* Back overlapping code card */}
				<div className="border-soft bg-elevation-level1/80 absolute top-4 right-5 left-9 h-28 rounded-t-xl border border-b-0 px-3 py-2 opacity-75">
					<div className="flex items-center justify-between font-mono text-[10px]">
						<span className="text-fg-tertiary">formatHeaders.ts</span>
						<span className="text-fg-tertiary/70">TS</span>
					</div>
				</div>

				{/* Front cropped elevated code card */}
				<div className="border-border/80 bg-elevation-level1 relative z-10 w-full rounded-tl-xl border border-r-0 border-b-0 shadow-[0_12px_28px_-10px_rgba(0,0,0,0.14)]">
					<div className="border-soft bg-fill1/60 flex items-center justify-between gap-2 border-b px-3 py-2">
						<div className="flex items-center gap-1.5">
							<span className="bg-primary size-1.5 rounded-full" />
							<span className="text-fg font-mono text-[11px] font-medium">
								retryFetch.ts
							</span>
						</div>
						<Badge variant="soft" color="success" size="sm">
							<IconSlot slot="check" />
							Copied
						</Badge>
					</div>
					<div className="flex font-mono text-[10px] leading-5">
						<div
							aria-hidden="true"
							className="border-soft/70 bg-fill1/25 text-fg-tertiary/65 flex w-7 shrink-0 flex-col border-r py-2 pr-1.5 text-right tabular-nums select-none">
							<span>1</span>
							<span>2</span>
							<span>3</span>
							<span>4</span>
						</div>
						<div className="flex min-w-0 flex-1 flex-col py-2 pl-2.5">
							<span className="text-fg truncate">
								<span className="text-primary-text">export async</span> function
								retry&lt;T&gt;(
							</span>
							<span className="text-fg-secondary truncate pl-2">
								fn: () =&gt; Promise&lt;T&gt;,
							</span>
							<span className="text-fg-secondary truncate pl-2">
								tries = <span className="text-info-text">3</span>
							</span>
							<span className="text-fg-tertiary truncate">
								) {"{"} ... {"}"}
							</span>
						</div>
					</div>
				</div>
			</div>
		)
	}

	if (industry === "Validation") {
		return (
			<div className="bg-fill1 border-soft relative flex h-48 w-full items-end overflow-hidden rounded-lg border px-4 pt-5 pb-0">
				<div className="border-border/80 bg-elevation-level1 relative z-10 flex w-full flex-col overflow-hidden rounded-t-xl border border-b-0 shadow-[0_12px_28px_-10px_rgba(0,0,0,0.14)]">
					<div className="border-soft bg-fill1/60 flex items-center justify-between border-b px-3.5 py-2">
						<span className="text-fg font-mono text-[11px] font-medium">
							payload.schema.json
						</span>
						<Badge variant="soft" color="success" size="sm">
							3 / 3 passed
						</Badge>
					</div>
					<div className="divide-soft/80 divide-y">
						{[
							{ label: "Syntax valid", meta: "RFC 8259" },
							{ label: "Types matched", meta: "14 fields" },
							{ label: "No duplicates", meta: "0 conflicts" },
						].map((item) => (
							<div
								key={item.label}
								className="flex items-center justify-between px-3.5 py-2.5 text-xs">
								<div className="flex items-center gap-2">
									<span className="bg-success-accent text-success-text inline-flex size-4 items-center justify-center rounded-full">
										<IconSlot slot="check" className="size-2.5" />
									</span>
									<span className="text-fg font-medium">{item.label}</span>
								</div>
								<span className="text-fg-tertiary font-mono text-[10px]">
									{item.meta}
								</span>
							</div>
						))}
					</div>
				</div>
			</div>
		)
	}

	return (
		<div className="bg-fill1 border-soft relative flex h-48 w-full items-end overflow-hidden rounded-lg border px-4 pt-5 pb-0">
			<div className="border-border/80 bg-elevation-level1 relative z-10 flex w-full flex-col gap-3 rounded-t-xl border border-b-0 p-3.5 shadow-[0_12px_28px_-10px_rgba(0,0,0,0.14)]">
				<div className="flex items-center justify-between gap-2">
					<div className="flex items-center gap-1.5 font-mono text-[11px]">
						<span className="bg-primary/12 text-primary-text rounded-xs px-1.5 py-0.5 font-semibold">
							GET
						</span>
						<span className="text-fg font-medium">/v1/health</span>
					</div>
					<span className="text-success-text inline-flex items-center gap-1 font-mono text-[10px] font-medium">
						<span className="bg-success size-1.5 rounded-full" />
						200 OK
					</span>
				</div>

				<div className="flex items-baseline justify-between">
					<span className="font-heading text-fg text-2xl leading-none font-semibold tracking-tight tabular-nums">
						99.98%
					</span>
					<span className="text-fg-tertiary font-mono text-[10px] tabular-nums">
						p95 · 21ms
					</span>
				</div>

				<div className="flex flex-col gap-1.5">
					<div
						className="border-soft/80 flex h-11 items-end gap-1 border-b pb-1"
						aria-label="12-bar latency chart">
						{HEALTH_LATENCY_BARS.map((height, idx) => (
							<span
								key={idx}
								style={{ height: `${height}%` }}
								className={cn(
									"flex-1 rounded-t-xs",
									idx >= 9 ? "bg-primary" : "bg-primary/28"
								)}
							/>
						))}
					</div>
					<div className="text-fg-tertiary flex items-center justify-between font-mono text-[9px]">
						<span>00:00</span>
						<span>Now</span>
					</div>
				</div>
			</div>
		</div>
	)
}

function ChangelogThumbnail({ badge }: { badge: string }) {
	return (
		<div className="border-soft bg-fill1 relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-xl border lg:ml-auto lg:aspect-auto lg:h-[150px] lg:w-[240px]">
			<SubtleGridBackdrop />

			{badge === "v 3.0" && (
				<div className="border-border/80 bg-elevation-level1 relative z-10 flex items-center justify-center rounded-xl border px-5 py-3.5 shadow-[0_8px_22px_-8px_rgba(0,0,0,0.12)]">
					<svg
						viewBox="0 0 64 32"
						className="h-7 w-14"
						fill="none"
						aria-hidden="true">
						<path
							d="M19 5C14.5 5 13 7.5 13 11V13C13 15 11.5 16 9.5 16C11.5 16 13 17 13 19V21C13 24.5 14.5 27 19 27"
							stroke="var(--color-fg)"
							strokeWidth="2.2"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
						<path
							d="M45 5C49.5 5 51 7.5 51 11V13C51 15 52.5 16 54.5 16C52.5 16 51 17 51 19V21C51 24.5 49.5 27 45 27"
							stroke="var(--color-fg)"
							strokeWidth="2.2"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
						<circle cx="25.5" cy="16" r="1.75" fill="var(--color-primary)" />
						<circle cx="32" cy="16" r="1.75" fill="var(--color-fg-tertiary)" />
						<circle
							cx="38.5"
							cy="16"
							r="1.75"
							fill="var(--color-fg-tertiary)"
						/>
					</svg>
					<span className="bg-primary text-primary-fg border-elevation-level1 absolute -top-2 -right-2 inline-flex size-5 items-center justify-center rounded-full border-2 shadow-xs">
						<IconSlot slot="check" className="size-3" />
					</span>
				</div>
			)}

			{badge === "v 2.14" && (
				<div className="border-border/80 bg-elevation-level1 relative z-10 flex items-center gap-3 rounded-xl border px-4 py-3 shadow-[0_8px_22px_-8px_rgba(0,0,0,0.12)]">
					<svg
						viewBox="0 0 40 24"
						className="h-6 w-10 shrink-0"
						fill="none"
						aria-hidden="true">
						<circle cx="5" cy="7" r="2.25" fill="var(--color-primary)" />
						<path
							d="M10 7H35M35 7L30.5 3M35 7L30.5 11"
							stroke="var(--color-primary)"
							strokeWidth="1.75"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
						<circle cx="35" cy="17" r="2.25" fill="var(--color-fg-tertiary)" />
						<path
							d="M30 17H5M5 17L9.5 13M5 17L9.5 21"
							stroke="var(--color-fg-secondary)"
							strokeWidth="1.75"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
					</svg>
					<Badge variant="soft" color="success" size="sm" className="font-mono">
						200
					</Badge>
				</div>
			)}

			{badge === "v 2.13" && (
				<div className="relative z-10 h-[82px] w-[124px]">
					{/* Back card */}
					<div className="border-border/70 bg-fill2/95 absolute top-0 right-0 h-[58px] w-[104px] rounded-lg border" />
					{/* Front card with subtle accent tab */}
					<div className="border-border/80 bg-elevation-level1 absolute bottom-0 left-0 flex h-[60px] w-[104px] flex-col justify-between overflow-hidden rounded-lg border p-2.5 shadow-[0_8px_20px_-8px_rgba(0,0,0,0.14)]">
						<div className="flex items-center justify-between">
							<span className="bg-primary h-1.5 w-7 rounded-full" />
							<span className="text-fg-tertiary font-mono text-[8px] font-medium">
								TS
							</span>
						</div>
						<div className="flex flex-col gap-1.5">
							<div className="flex items-center gap-1">
								<span className="bg-primary/40 h-1 w-4 rounded-full" />
								<span className="bg-fill4 h-1 w-10 rounded-full" />
							</div>
							<span className="bg-fill3 h-1 w-12 rounded-full" />
						</div>
					</div>
				</div>
			)}

			{badge === "v 2.12" && (
				<div className="border-border/80 bg-elevation-level1 relative z-10 flex items-center gap-1.5 rounded-xl border px-4 py-3 font-mono shadow-[0_8px_22px_-8px_rgba(0,0,0,0.12)]">
					<span className="text-fg-tertiary text-lg font-normal">/</span>
					<span className="border-primary/35 bg-primary/15 text-primary-text rounded-md border px-2.5 py-0.5 text-base font-medium">
						.*
					</span>
					<span className="text-fg-tertiary text-lg font-normal">/</span>
					<span className="text-fg-tertiary/80 ml-0.5 self-start text-[10px]">
						gm
					</span>
				</div>
			)}
		</div>
	)
}

function BrandMarquee() {
	const x = useMotionValue(0)
	const isHovered = React.useRef(false)
	const trackRef = React.useRef<HTMLDivElement>(null)

	useAnimationFrame((_, delta) => {
		if (isHovered.current || !trackRef.current) return
		const halfWidth = trackRef.current.scrollWidth / 2
		if (halfWidth <= 0) return

		const current = x.get()
		let next = current - (32 * delta) / 1000
		if (Math.abs(next) >= halfWidth) {
			next += halfWidth
		}
		x.set(next)
	})

	return (
		<div
			className="w-full max-w-full min-w-0 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)] py-1 sm:[mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
			onMouseEnter={() => {
				isHovered.current = true
			}}
			onMouseLeave={() => {
				isHovered.current = false
			}}>
			<motion.div
				ref={trackRef}
				style={{ x }}
				className="flex w-max will-change-transform">
				{[0, 1].map((trackIdx) => (
					<div
						key={trackIdx}
						className="flex shrink-0 items-center gap-4 pr-4 sm:gap-6 sm:pr-6">
						{BRAND_LOGOS.map((brand) => (
							<div
								key={`${trackIdx}-${brand.name}`}
								className="h-8 shrink-0 opacity-80 sm:h-12">
								<img
									src={brand.light}
									alt={brand.name}
									className="h-8 w-auto sm:h-12 dark:hidden"
								/>
								<img
									src={brand.dark}
									alt={brand.name}
									className="hidden h-8 w-auto sm:h-12 dark:block"
								/>
							</div>
						))}
					</div>
				))}
			</motion.div>
		</div>
	)
}

export default function Preview07Page() {
	const [activeWorkflowIdx, setActiveWorkflowIdx] = React.useState(0)
	const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)
	const [isDesktop, setIsDesktop] = React.useState(false)

	React.useEffect(() => {
		const mq = window.matchMedia("(min-width: 1024px)")
		setIsDesktop(mq.matches)
		const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches)
		mq.addEventListener("change", onChange)
		return () => mq.removeEventListener("change", onChange)
	}, [])

	React.useEffect(() => {
		const elements = WORKFLOW_STEPS.map((s) => document.getElementById(s.id))
		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						const idx = WORKFLOW_STEPS.findIndex(
							(s) => s.id === entry.target.id
						)
						if (idx !== -1) setActiveWorkflowIdx(idx)
					}
				}
			},
			{ rootMargin: "-25% 0px -55% 0px", threshold: 0 }
		)
		for (const el of elements) {
			if (el) observer.observe(el)
		}
		return () => observer.disconnect()
	}, [])

	return (
		<div className="bg-bg text-fg font-body min-h-screen w-screen max-w-[100vw] overflow-x-clip">
			{/* Top Navbar */}
			<header className="border-soft bg-bg sticky top-0 z-30 border-b">
				<div className="mx-4 flex h-16 max-w-7xl items-center justify-between gap-4 min-[1312px]:mx-auto">
					<a href="#top" className="inline-flex shrink-0 items-center">
						<RadianLogo />
					</a>

					<NavigationMenu viewport={false} className="hidden lg:flex">
						<NavigationMenuList className="items-center">
							<NavigationMenuItem>
								<NavigationMenuTrigger>Tools</NavigationMenuTrigger>
								<NavigationMenuContent className="p-0 group-data-[viewport=false]/navigation-menu:rounded-lg group-data-[viewport=false]/navigation-menu:shadow-[0px_2px_8px_-2px_rgba(21,23,28,0.02)]!">
									<div className="grid w-fit max-w-[calc(100vw-2rem)] grid-cols-1 gap-2 p-2 sm:grid-cols-[300px_231px]">
										<div className="flex flex-col gap-2 pb-3">
											<span className="text-fg-tertiary px-2 py-1 text-xs font-medium">
												Core Tools
											</span>
											<div className="flex flex-col">
												{[
													{
														title: "JSON Formatter",
														desc: "Clean up and validate JSON.",
														icon: "code" as const,
													},
													{
														title: "API Tester",
														desc: "Send requests and inspect responses.",
														icon: "link" as const,
													},
													{
														title: "Snippet Manager",
														desc: "Save and reuse common code.",
														icon: "file-text" as const,
													},
													{
														title: "Regex Tester",
														desc: "Test patterns with instant matches.",
														icon: "search" as const,
													},
													{
														title: "Syntax Checker",
														desc: "Catch code errors before shipping.",
														icon: "check" as const,
													},
													{
														title: "All Tools",
														desc: "Explore all 40+ developer utilities.",
														icon: "dashboard" as const,
													},
												].map((item) => (
													<NavigationMenuLink
														key={item.title}
														href="#top"
														className="rounded-lg p-2">
														<div className="flex items-center gap-2">
															<span className="border-soft bg-fill1 text-fg-secondary inline-flex shrink-0 items-center justify-center rounded-lg border p-2">
																<IconSlot
																	slot={item.icon}
																	className="size-[18px]"
																/>
															</span>
															<div className="flex flex-col gap-1">
																<div className="text-fg text-sm font-medium">
																	{item.title}
																</div>
																<p className="text-fg-secondary text-xs">
																	{item.desc}
																</p>
															</div>
														</div>
													</NavigationMenuLink>
												))}
											</div>
										</div>
										<Card className="border-soft bg-fill1 flex h-full w-[231px] flex-col justify-between gap-2 overflow-hidden rounded-lg border p-2 shadow-none">
											<NavPromoVisual kind="radian" />
											<div>
												<div className="text-fg text-sm font-semibold">
													Radian 3.0
												</div>
												<p className="text-fg-secondary mt-1 text-xs">
													Explore all your everyday dev tools in one unified
													workspace.
												</p>
											</div>
										</Card>
									</div>
								</NavigationMenuContent>
							</NavigationMenuItem>

							<NavigationMenuItem>
								<NavigationMenuTrigger>Platform</NavigationMenuTrigger>
								<NavigationMenuContent className="p-0 group-data-[viewport=false]/navigation-menu:rounded-lg group-data-[viewport=false]/navigation-menu:shadow-[0px_2px_8px_-2px_rgba(21,23,28,0.02)]!">
									<div className="grid w-fit max-w-[calc(100vw-2rem)] grid-cols-1 gap-2 p-2 lg:grid-cols-[300px_300px_220px]">
										<div className="flex flex-col gap-2 pb-3">
											<span className="text-fg-tertiary px-2 py-1 text-xs font-medium">
												Product
											</span>
											<div className="flex flex-col">
												{[
													{
														title: "Overview",
														desc: "Explore what Radian offers.",
														icon: "info" as const,
													},
													{
														title: "Integrations",
														desc: "Connect your editor and Git.",
														icon: "blocks" as const,
													},
													{
														title: "Pricing",
														desc: "Review plans, usage, and costs.",
														icon: "card" as const,
													},
													{
														title: "Download",
														desc: "Get the native desktop app.",
														icon: "inbox" as const,
													},
												].map((item) => (
													<NavigationMenuLink
														key={item.title}
														href="#workflow"
														className="rounded-lg p-2">
														<div className="flex items-center gap-2">
															<span className="border-soft bg-fill1 text-fg-secondary inline-flex shrink-0 items-center justify-center rounded-lg border p-2">
																<IconSlot
																	slot={item.icon}
																	className="size-[18px]"
																/>
															</span>
															<div className="flex flex-col gap-1">
																<div className="text-fg text-sm font-medium">
																	{item.title}
																</div>
																<p className="text-fg-secondary text-xs">
																	{item.desc}
																</p>
															</div>
														</div>
													</NavigationMenuLink>
												))}
											</div>
										</div>

										<div className="flex flex-col gap-2 pb-3">
											<span className="text-fg-tertiary px-2 py-1 text-xs font-medium">
												Solutions
											</span>
											<div className="flex flex-col">
												{[
													{
														title: "Team Libraries",
														desc: "Share snippets across your team.",
														icon: "folder" as const,
													},
													{
														title: "API Environments",
														desc: "Manage shared headers and endpoints.",
														icon: "code" as const,
													},
													{
														title: "Debug Logs",
														desc: "Share request and payload history.",
														icon: "terminal" as const,
														isNew: true,
													},
													{
														title: "Security",
														desc: "SAML SSO and audit logging.",
														icon: "shield" as const,
													},
												].map((item) => (
													<NavigationMenuLink
														key={item.title}
														href="#sync"
														className="rounded-lg p-2">
														<div className="flex items-center gap-2">
															<span className="border-soft bg-fill1 text-fg-secondary inline-flex shrink-0 items-center justify-center rounded-lg border p-2">
																<IconSlot
																	slot={item.icon}
																	className="size-[18px]"
																/>
															</span>
															<div className="flex flex-col gap-1">
																<div className="flex items-center gap-1.5 text-sm font-medium">
																	<span className="text-fg">{item.title}</span>
																	{item.isNew && (
																		<Badge color="neutral" size="sm">
																			NEW
																		</Badge>
																	)}
																</div>
																<p className="text-fg-secondary text-xs">
																	{item.desc}
																</p>
															</div>
														</div>
													</NavigationMenuLink>
												))}
											</div>
										</div>

										<Card className="border-soft bg-fill1 flex h-full min-h-[260px] w-[220px] flex-col justify-between gap-2 rounded-lg border p-2 shadow-none">
											<NavPromoVisual kind="download" />
											<div>
												<div className="text-fg text-sm font-semibold">
													Download Radian
												</div>
												<p className="text-fg-secondary mt-1 text-xs">
													Install the desktop app on your Mac or Windows system.
												</p>
											</div>
										</Card>
									</div>
								</NavigationMenuContent>
							</NavigationMenuItem>

							<NavigationMenuItem>
								<NavigationMenuTrigger>Resources</NavigationMenuTrigger>
								<NavigationMenuContent className="p-0 group-data-[viewport=false]/navigation-menu:rounded-lg group-data-[viewport=false]/navigation-menu:shadow-[0px_2px_8px_-2px_rgba(21,23,28,0.02)]!">
									<div className="grid w-fit max-w-[calc(100vw-2rem)] grid-cols-1 gap-2 p-2 lg:grid-cols-[260px_260px_260px_260px]">
										<div className="flex flex-col gap-2 pb-3">
											<span className="text-fg-tertiary px-2 py-1 text-xs font-medium">
												Updates
											</span>
											<div className="flex flex-col">
												{[
													{
														title: "Blog",
														desc: "Engineering tips and product news.",
														icon: "file-text" as const,
													},
													{
														title: "Changelog",
														desc: "Fresh updates and tool releases.",
														icon: "clock" as const,
													},
													{
														title: "Affiliate",
														desc: "Earn rewards for referring devs.",
														icon: "sparkles" as const,
														isNew: true,
													},
													{
														title: "Status",
														desc: "Platform uptime and incidents.",
														icon: "bar-chart" as const,
													},
												].map((item) => (
													<NavigationMenuLink
														key={item.title}
														href="#changelog"
														className="rounded-lg p-2">
														<div className="flex items-center gap-2">
															<span className="border-soft bg-fill1 text-fg-secondary inline-flex shrink-0 items-center justify-center rounded-lg border p-2">
																<IconSlot
																	slot={item.icon}
																	className="size-[18px]"
																/>
															</span>
															<div className="flex flex-col gap-1">
																<div className="flex items-center gap-1.5 text-sm font-medium">
																	<span className="text-fg">{item.title}</span>
																	{item.isNew && (
																		<Badge color="neutral" size="sm">
																			NEW
																		</Badge>
																	)}
																</div>
																<p className="text-fg-secondary text-xs">
																	{item.desc}
																</p>
															</div>
														</div>
													</NavigationMenuLink>
												))}
											</div>
										</div>

										<div className="flex flex-col gap-2 pb-3">
											<span className="text-fg-tertiary px-2 py-1 text-xs font-medium">
												Learn
											</span>
											<div className="flex flex-col">
												{[
													{
														title: "Documentation",
														desc: "Developer docs and tool guides.",
														icon: "book" as const,
													},
													{
														title: "Integrations",
														desc: "Connect IDEs and external tools.",
														icon: "link" as const,
													},
													{
														title: "Help Center",
														desc: "Support articles and setup guides.",
														icon: "info" as const,
													},
													{
														title: "FAQ",
														desc: "Answers to common questions.",
														icon: "search" as const,
													},
												].map((item) => (
													<NavigationMenuLink
														key={item.title}
														href="#faq"
														className="rounded-lg p-2">
														<div className="flex items-center gap-2">
															<span className="border-soft bg-fill1 text-fg-secondary inline-flex shrink-0 items-center justify-center rounded-lg border p-2">
																<IconSlot
																	slot={item.icon}
																	className="size-[18px]"
																/>
															</span>
															<div className="flex flex-col gap-1">
																<div className="text-fg text-sm font-medium">
																	{item.title}
																</div>
																<p className="text-fg-secondary text-xs">
																	{item.desc}
																</p>
															</div>
														</div>
													</NavigationMenuLink>
												))}
											</div>
										</div>

										<Card className="border-soft bg-fill1 flex h-full min-h-[260px] w-[260px] flex-col justify-between gap-2 rounded-lg border p-2 shadow-none">
											<NavPromoVisual kind="help" />
											<div>
												<div className="text-fg text-sm font-semibold">
													Help Center
												</div>
												<p className="text-fg-secondary mt-1 text-xs">
													Access help channels, explore FAQs, or reach the right
													team.
												</p>
											</div>
										</Card>

										<Card className="border-soft bg-fill1 flex h-full min-h-[260px] w-[260px] flex-col justify-between gap-2 rounded-lg border p-2 shadow-none">
											<NavPromoVisual kind="docs" />
											<div>
												<div className="text-fg text-sm font-semibold">
													Documentation
												</div>
												<p className="text-fg-secondary mt-1 text-xs">
													Technical guides for APIs, snippets, and workflows.
												</p>
											</div>
										</Card>
									</div>
								</NavigationMenuContent>
							</NavigationMenuItem>

							<NavigationMenuItem>
								<NavigationMenuTrigger>Company</NavigationMenuTrigger>
								<NavigationMenuContent className="p-0 group-data-[viewport=false]/navigation-menu:rounded-lg group-data-[viewport=false]/navigation-menu:shadow-[0px_2px_8px_-2px_rgba(21,23,28,0.02)]!">
									<div className="grid w-fit max-w-[calc(100vw-2rem)] grid-cols-1 gap-2 p-2 lg:grid-cols-[300px_300px_220px]">
										<div className="flex flex-col gap-2 pb-3">
											<span className="text-fg-tertiary px-2 py-1 text-xs font-medium">
												About
											</span>
											<div className="flex flex-col">
												{[
													{
														title: "About",
														desc: "Built for teams that ship.",
														icon: "building" as const,
													},
													{
														title: "Customers",
														desc: "Real stories from dev teams.",
														icon: "quote" as const,
													},
													{
														title: "Insights",
														desc: "Workflows and coding best practices.",
														icon: "lightbulb" as const,
													},
													{
														title: "Press",
														desc: "Media coverage and brand assets.",
														icon: "megaphone" as const,
													},
												].map((item) => (
													<NavigationMenuLink
														key={item.title}
														href="#stories"
														className="rounded-lg p-2">
														<div className="flex items-center gap-2">
															<span className="border-soft bg-fill1 text-fg-secondary inline-flex shrink-0 items-center justify-center rounded-lg border p-2">
																<IconSlot
																	slot={item.icon}
																	className="size-[18px]"
																/>
															</span>
															<div className="flex flex-col gap-1">
																<div className="text-fg text-sm font-medium">
																	{item.title}
																</div>
																<p className="text-fg-secondary text-xs">
																	{item.desc}
																</p>
															</div>
														</div>
													</NavigationMenuLink>
												))}
											</div>
										</div>

										<div className="flex flex-col gap-2 pb-3">
											<span className="text-fg-tertiary px-2 py-1 text-xs font-medium">
												Connect
											</span>
											<div className="flex flex-col">
												{[
													{
														title: "Community",
														desc: "Developer discussions and events.",
														icon: "messages-square" as const,
														badge: "NEW",
													},
													{
														title: "Careers",
														desc: "Open roles and engineering teams.",
														icon: "briefcase" as const,
														badge: "HIRING",
													},
													{
														title: "Support",
														desc: "Direct help from our team.",
														icon: "headset" as const,
													},
													{
														title: "Sales",
														desc: "Custom plans and security reviews.",
														icon: "calendar-check" as const,
													},
												].map((item) => (
													<NavigationMenuLink
														key={item.title}
														href="#faq"
														className="rounded-lg p-2">
														<div className="flex items-center gap-2">
															<span className="border-soft bg-fill1 text-fg-secondary inline-flex shrink-0 items-center justify-center rounded-lg border p-2">
																<IconSlot
																	slot={item.icon}
																	className="size-[18px]"
																/>
															</span>
															<div className="flex flex-col gap-1">
																<div className="flex items-center gap-1.5 text-sm font-medium">
																	<span className="text-fg">{item.title}</span>
																	{item.badge && (
																		<Badge color="neutral" size="sm">
																			{item.badge}
																		</Badge>
																	)}
																</div>
																<p className="text-fg-secondary text-xs">
																	{item.desc}
																</p>
															</div>
														</div>
													</NavigationMenuLink>
												))}
											</div>
										</div>

										<Card className="border-soft bg-fill1 flex h-full min-h-[260px] w-[220px] flex-col justify-between gap-2 rounded-lg border p-2 shadow-none">
											<NavPromoVisual kind="stories" />
											<div>
												<div className="text-fg text-sm font-semibold">
													Latest Stories
												</div>
												<p className="text-fg-secondary mt-1 text-xs">
													Read our blog for tool updates, workflows, and company
													news.
												</p>
											</div>
										</Card>
									</div>
								</NavigationMenuContent>
							</NavigationMenuItem>

							<NavigationMenuItem>
								<NavigationMenuLink
									href="#pricing"
									className={navigationMenuTriggerStyle()}>
									Pricing
								</NavigationMenuLink>
							</NavigationMenuItem>
						</NavigationMenuList>
					</NavigationMenu>

					<div className="flex items-center gap-2">
						<Button
							variant="ghost"
							color="neutral"
							size="lg"
							className="hidden lg:inline-flex">
							Sign in
						</Button>
						<Button
							color="neutral"
							variant="strong"
							size="lg"
							className="hover:bg-primary! hover:text-primary-fg! hidden transition-colors duration-200 lg:inline-flex">
							Start for free
						</Button>
						<IconButton
							variant="ghost"
							color="neutral"
							size="lg"
							className="-mr-2.5 lg:hidden"
							onClick={() => setMobileMenuOpen((prev) => !prev)}
							aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
							aria-expanded={mobileMenuOpen}>
							<IconSlot
								slot={mobileMenuOpen ? "cross" : "menu"}
								className="size-5"
							/>
						</IconButton>
					</div>
				</div>

				{mobileMenuOpen && (
					<div className="border-soft bg-bg fixed inset-x-0 top-16 bottom-0 z-40 flex flex-col overflow-y-auto border-t px-4 pt-2 pb-6 sm:px-6 lg:hidden">
						<nav aria-label="Mobile navigation">
							<Accordion
								type="single"
								collapsible
								variant="open"
								indicator="chevron"
								className="border-soft border-b">
								<AccordionItem value="template" className="border-soft">
									<AccordionTrigger className="heading-5 text-fg py-4">
										Template
									</AccordionTrigger>
									<AccordionContent className="pb-4">
										<span className="text-fg-tertiary block px-2 py-1 text-xs font-medium">
											Pages
										</span>
										<div className="mt-1 flex flex-col">
											{[
												{
													title: "Hero 1",
													desc: "Explore a different Hero Variant.",
												},
												{
													title: "Hero 2",
													desc: "Explore a different Hero Variant.",
												},
												{
													title: "Hero 3",
													desc: "Explore a different Hero Variant.",
												},
												{
													title: "Hero 4",
													desc: "Explore a different Hero Variant.",
												},
												{
													title: "Waitlist",
													desc: "Explore the Waitlist Page.",
												},
												{
													title: "404",
													desc: "Explore the 404 Page.",
												},
											].map((item) => (
												<a
													key={item.title}
													href="#top"
													onClick={() => setMobileMenuOpen(false)}
													className="hover:bg-fill1 flex items-center gap-3 rounded-lg p-2 transition-colors">
													<span className="border-soft bg-fill1 text-fg-secondary inline-flex shrink-0 items-center justify-center rounded-lg border p-2">
														<IconSlot
															slot="dashboard"
															className="size-[18px]"
														/>
													</span>
													<div className="flex flex-col gap-0.5">
														<span className="text-fg text-sm font-medium">
															{item.title}
														</span>
														<span className="text-fg-secondary text-xs">
															{item.desc}
														</span>
													</div>
												</a>
											))}
										</div>
									</AccordionContent>
								</AccordionItem>

								<AccordionItem value="product" className="border-soft">
									<AccordionTrigger className="heading-5 text-fg py-4">
										Product
									</AccordionTrigger>
									<AccordionContent className="pb-4">
										<div className="flex flex-col gap-4">
											{[
												{
													label: "Core",
													href: "#workflow",
													items: [
														{
															title: "Overview",
															desc: "Explore what Radian offers.",
															icon: "info" as const,
														},
														{
															title: "Integrations",
															desc: "Connect tools and sync data.",
															icon: "link" as const,
														},
														{
															title: "Pricing",
															desc: "Review plans, usage, and costs.",
															icon: "bar-chart" as const,
														},
														{
															title: "Download",
															desc: "Get the native desktop app.",
															icon: "upload" as const,
														},
													],
												},
												{
													label: "Features",
													href: "#sync",
													items: [
														{
															title: "Prebuilt Templates",
															desc: "Ship faster using templates.",
															icon: "file-text" as const,
														},
														{
															title: "API Connectors",
															desc: "Link platforms through APIs.",
															icon: "code" as const,
														},
														{
															title: "Workflow Rules",
															desc: "Define logic for automation.",
															icon: "git-branch" as const,
															badge: "NEW",
														},
														{
															title: "Security",
															desc: "Protect data with safeguards.",
															icon: "shield" as const,
														},
													],
												},
											].map((group) => (
												<div key={group.label}>
													<span className="text-fg-tertiary block px-2 py-1 text-xs font-medium">
														{group.label}
													</span>
													<div className="flex flex-col">
														{group.items.map((item) => (
															<a
																key={item.title}
																href={group.href}
																onClick={() => setMobileMenuOpen(false)}
																className="hover:bg-fill1 flex items-center gap-3 rounded-lg p-2 transition-colors">
																<span className="border-soft bg-fill1 text-fg-secondary inline-flex shrink-0 items-center justify-center rounded-lg border p-2">
																	<IconSlot
																		slot={item.icon}
																		className="size-[18px]"
																	/>
																</span>
																<div className="flex flex-col gap-0.5">
																	<div className="flex items-center gap-1.5 text-sm font-medium">
																		<span className="text-fg">
																			{item.title}
																		</span>
																		{"badge" in item && item.badge && (
																			<Badge color="neutral" size="sm">
																				{item.badge}
																			</Badge>
																		)}
																	</div>
																	<span className="text-fg-secondary text-xs">
																		{item.desc}
																	</span>
																</div>
															</a>
														))}
													</div>
												</div>
											))}
										</div>
									</AccordionContent>
								</AccordionItem>

								<AccordionItem value="resources" className="border-soft">
									<AccordionTrigger className="heading-5 text-fg py-4">
										Resources
									</AccordionTrigger>
									<AccordionContent className="pb-4">
										<div className="flex flex-col gap-4">
											{[
												{
													label: "Explore",
													href: "#changelog",
													items: [
														{
															title: "Blog",
															desc: "Product updates and insights.",
															icon: "file-text" as const,
														},
														{
															title: "Changelog",
															desc: "Release notes and changes.",
															icon: "sparkles" as const,
														},
														{
															title: "Affiliate",
															desc: "Earn rewards by referring users.",
															icon: "users" as const,
															badge: "NEW",
														},
														{
															title: "Status",
															desc: "Platform uptime and incidents.",
															icon: "clock" as const,
														},
													],
												},
												{
													label: "Learn",
													href: "#faq",
													items: [
														{
															title: "Documentation",
															desc: "Developer docs and guides.",
															icon: "code" as const,
														},
														{
															title: "Integrations",
															desc: "Sync external platforms.",
															icon: "link" as const,
														},
														{
															title: "Help Center",
															desc: "Support articles and guides.",
															icon: "info" as const,
														},
														{
															title: "FAQ",
															desc: "Answers to common questions.",
															icon: "search" as const,
														},
													],
												},
											].map((group) => (
												<div key={group.label}>
													<span className="text-fg-tertiary block px-2 py-1 text-xs font-medium">
														{group.label}
													</span>
													<div className="flex flex-col">
														{group.items.map((item) => (
															<a
																key={item.title}
																href={group.href}
																onClick={() => setMobileMenuOpen(false)}
																className="hover:bg-fill1 flex items-center gap-3 rounded-lg p-2 transition-colors">
																<span className="border-soft bg-fill1 text-fg-secondary inline-flex shrink-0 items-center justify-center rounded-lg border p-2">
																	<IconSlot
																		slot={item.icon}
																		className="size-[18px]"
																	/>
																</span>
																<div className="flex flex-col gap-0.5">
																	<div className="flex items-center gap-1.5 text-sm font-medium">
																		<span className="text-fg">
																			{item.title}
																		</span>
																		{"badge" in item && item.badge && (
																			<Badge color="neutral" size="sm">
																				{item.badge}
																			</Badge>
																		)}
																	</div>
																	<span className="text-fg-secondary text-xs">
																		{item.desc}
																	</span>
																</div>
															</a>
														))}
													</div>
												</div>
											))}
										</div>
									</AccordionContent>
								</AccordionItem>

								<AccordionItem value="company" className="border-soft">
									<AccordionTrigger className="heading-5 text-fg py-4">
										Company
									</AccordionTrigger>
									<AccordionContent className="pb-4">
										<div className="flex flex-col gap-4">
											{[
												{
													label: "Company",
													href: "#stories",
													items: [
														{
															title: "About",
															desc: "Company mission and vision.",
															icon: "users" as const,
														},
														{
															title: "Customers",
															desc: "Real stories and use cases.",
															icon: "box" as const,
														},
														{
															title: "Insights",
															desc: "Trends and best practices.",
															icon: "file-text" as const,
														},
														{
															title: "Press",
															desc: "Media coverage and news.",
															icon: "info" as const,
														},
													],
												},
												{
													label: "Connect",
													href: "#faq",
													items: [
														{
															title: "Community",
															desc: "Discussions and events.",
															icon: "sparkles" as const,
															badge: "NEW",
														},
														{
															title: "Careers",
															desc: "Open roles and teams.",
															icon: "briefcase" as const,
															badge: "HIRING",
														},
														{
															title: "Support",
															desc: "Help and product assistance.",
															icon: "inbox" as const,
														},
														{
															title: "Sales",
															desc: "Pricing and plan guidance.",
															icon: "headset" as const,
														},
													],
												},
											].map((group) => (
												<div key={group.label}>
													<span className="text-fg-tertiary block px-2 py-1 text-xs font-medium">
														{group.label}
													</span>
													<div className="flex flex-col">
														{group.items.map((item) => (
															<a
																key={item.title}
																href={group.href}
																onClick={() => setMobileMenuOpen(false)}
																className="hover:bg-fill1 flex items-center gap-3 rounded-lg p-2 transition-colors">
																<span className="border-soft bg-fill1 text-fg-secondary inline-flex shrink-0 items-center justify-center rounded-lg border p-2">
																	<IconSlot
																		slot={item.icon}
																		className="size-[18px]"
																	/>
																</span>
																<div className="flex flex-col gap-0.5">
																	<div className="flex items-center gap-1.5 text-sm font-medium">
																		<span className="text-fg">
																			{item.title}
																		</span>
																		{"badge" in item && item.badge && (
																			<Badge color="neutral" size="sm">
																				{item.badge}
																			</Badge>
																		)}
																	</div>
																	<span className="text-fg-secondary text-xs">
																		{item.desc}
																	</span>
																</div>
															</a>
														))}
													</div>
												</div>
											))}
										</div>
									</AccordionContent>
								</AccordionItem>
							</Accordion>

							<a
								href="#pricing"
								onClick={() => setMobileMenuOpen(false)}
								className="heading-5 text-fg hover:text-primary block py-4 font-medium transition-colors">
								Pricing
							</a>
						</nav>

						<div className="border-soft mt-auto grid grid-cols-1 gap-3 border-t pt-4 sm:grid-cols-2">
							<Button
								variant="outline"
								color="neutral"
								size="lg"
								className="w-full"
								onClick={() => setMobileMenuOpen(false)}>
								Sign in
							</Button>
							<Button
								color="neutral"
								variant="strong"
								size="lg"
								className="hover:bg-primary! hover:text-primary-fg! w-full transition-colors duration-200"
								onClick={() => setMobileMenuOpen(false)}>
								Start for free
							</Button>
						</div>
					</div>
				)}
			</header>

			<main id="top" className="w-full min-w-0 overflow-x-clip">
				{/* Hero Section */}
				<section className="border-soft mx-4 max-w-7xl border-x pt-10 pb-0 min-[1312px]:mx-auto sm:pt-14 lg:pt-20">
					<div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-4 text-center sm:px-6">
						<motion.div
							whileHover={{ scale: 1.1 }}
							transition={{ duration: 0.2, ease: [0.44, 0, 0.56, 1] }}
							className="border-soft bg-elevation-level1 rounded-control-lg inline-flex max-w-full cursor-pointer items-center gap-2 border py-1 pr-3 pl-1 text-xs">
							<Badge variant="strong" color="primary" size="sm">
								New
							</Badge>
							<span className="text-fg truncate">
								Radian 3.0 brings your everyday dev tools together
							</span>
							<IconSlot
								slot="right"
								className="text-fg-tertiary size-3.5 shrink-0"
							/>
						</motion.div>

						<h1 className="heading-1 text-fg">
							{[
								"The",
								"everyday",
								"toolkit",
								"for",
								"software",
								"developers.",
							].map((word, idx, arr) => (
								<React.Fragment key={word}>
									<motion.span
										initial={{ opacity: 0.001, y: 14, filter: "blur(6px)" }}
										animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
										transition={{
											type: "spring",
											bounce: 0,
											duration: 0.7,
											delay: 0.05 + idx * 0.05,
										}}
										className="inline-block">
										{word}
									</motion.span>
									{idx < arr.length - 1 ? " " : null}
								</React.Fragment>
							))}
						</h1>

						<p className="text-fg-secondary max-w-xl text-base">
							Everything you need for coding, debugging and testing, brought
							together in one place.
						</p>

						<div className="flex flex-wrap items-center justify-center gap-3">
							<MotionButton
								variant="outline"
								color="neutral"
								size="lg"
								whileTap="tap"
								variants={{
									tap: {
										boxShadow: "inset 0px 2px 4px 0px rgba(0, 0, 0, 0.08)",
									},
								}}
								transition={{ type: "spring", bounce: 0, duration: 0.25 }}>
								<motion.span
									className="inline-block"
									variants={{ tap: { scale: 0.97 } }}
									transition={{ type: "spring", bounce: 0, duration: 0.25 }}>
									Book a demo
								</motion.span>
							</MotionButton>
							<MotionButton
								color="neutral"
								variant="strong"
								size="lg"
								className="hover:bg-primary! hover:text-primary-fg! transition-colors duration-200"
								whileTap="tap"
								variants={{
									tap: {
										boxShadow: "inset 0px 2px 4px 0px rgba(0, 0, 0, 0.25)",
									},
								}}
								transition={{ type: "spring", bounce: 0, duration: 0.25 }}>
								<motion.span
									className="inline-block"
									variants={{ tap: { scale: 0.97 } }}
									transition={{ type: "spring", bounce: 0, duration: 0.25 }}>
									Start for free
								</motion.span>
							</MotionButton>
						</div>

						<p className="text-fg-secondary text-xs">
							Free to start • No account required
						</p>
					</div>

					{/* Hero Showcase */}
					<div className="mt-16">
						<Card className="border-soft relative isolate flex h-[540px] w-full flex-col justify-end overflow-hidden rounded-2xl border [mask-image:radial-gradient(white,black)] px-4 pt-6 pb-0 shadow-none sm:px-8 sm:pt-10 lg:h-[700px]">
							<img
								src="/preview-15-sky.jpg"
								alt=""
								className="pointer-events-none absolute inset-0 h-full w-full object-cover"
							/>
							<div
								aria-hidden="true"
								className="bg-primary pointer-events-none absolute inset-0 opacity-80 mix-blend-color"
							/>
							<motion.div
								className="relative z-10 mx-auto w-full max-w-[1012px]"
								initial={{ opacity: 1, scale: 0.96, y: 56 }}
								whileInView={{ opacity: 1, scale: 1, y: 0 }}
								viewport={{ once: false, amount: 0.1 }}
								transition={{
									type: "spring",
									stiffness: 500,
									damping: 60,
									mass: 1,
								}}>
								<HeroWorkbenchVisual />
							</motion.div>
						</Card>
					</div>

					{/* Brand Strip */}
					<div className="mt-10 flex w-full min-w-0 flex-col items-center gap-7 overflow-hidden pt-2 pb-12 sm:mt-16 sm:pb-[88px]">
						<p className="text-fg-secondary px-4 text-center text-xs sm:px-6">
							Trusted by 12,000+ developers, from solo builders to engineering
							teams
						</p>
						<BrandMarquee />
					</div>
				</section>

				<Divider />

				{/* Workflow Section (Sticky Sidebar + 4 Feature Blocks) */}
				<section id="workflow">
					<div className="border-soft mx-4 flex max-w-7xl flex-col gap-5 border-x px-5 pt-14 pb-10 min-[1312px]:mx-auto sm:pt-20 sm:pb-16 lg:px-16 lg:pt-[120px] lg:pb-24">
						<p className="text-primary text-xs font-medium">How Radian works</p>
						<h2 className="heading-3 text-fg max-w-4xl font-medium">
							Everything you need to ship.{" "}
							<span className="text-fg-secondary">
								Write, test, debug and manage everyday tasks without breaking
								flow.
							</span>
						</h2>
					</div>

					<Divider />

					<div className="border-soft mx-4 grid max-w-7xl border-x min-[1312px]:mx-auto lg:grid-cols-[300px_1fr]">
						{/* Left Sticky Column */}
						<div className="border-soft hidden px-6 py-8 lg:block lg:border-r lg:pt-16 lg:pr-8 lg:pb-16 lg:pl-10">
							<div className="lg:sticky lg:top-24">
								<nav
									aria-label="Workflow steps"
									className="flex flex-row flex-wrap gap-x-6 gap-y-3 lg:flex-col lg:gap-4">
									{WORKFLOW_STEPS.map((step, idx) => {
										const isActive = idx === activeWorkflowIdx
										return (
											<a
												key={step.id}
												href={`#${step.id}`}
												onClick={(e) => {
													e.preventDefault()
													setActiveWorkflowIdx(idx)
													document
														.getElementById(step.id)
														?.scrollIntoView({ behavior: "smooth" })
												}}
												className={cn(
													"heading-6 flex items-center gap-3 font-medium transition-colors",
													isActive
														? "text-fg"
														: "text-fg-secondary hover:text-fg"
												)}>
												<span
													aria-hidden="true"
													className="bg-soft relative h-6 w-0.5 shrink-0 overflow-hidden rounded-full">
													{isActive && (
														<motion.span
															layoutId="workflow-active-pill"
															transition={{
																type: "spring",
																stiffness: 500,
																damping: 40,
															}}
															className="bg-primary absolute inset-0 rounded-full"
														/>
													)}
												</span>
												<span>{step.label}</span>
											</a>
										)
									})}
								</nav>
							</div>
						</div>

						{/* Right Stacked 4 Feature Blocks */}
						<div className="flex min-w-0 flex-col gap-12 px-5 pt-8 pb-14 sm:gap-20 sm:pt-12 sm:pb-20 lg:gap-28 lg:px-16 lg:pt-16 lg:pb-[120px]">
							{/* Block 1: Triage */}
							<div
								id="workflow-collect"
								className="flex scroll-mt-24 flex-col gap-6">
								<h3 className="heading-4 text-fg max-w-2xl font-medium">
									Format and validate code.{" "}
									<span className="text-fg-secondary">
										Clean up JSON, check syntax and make your code easier to
										read.
									</span>
								</h3>
								<motion.div
									initial={{ opacity: 1, scale: 0.98, y: 40 }}
									whileInView={{ opacity: 1, scale: 1, y: 0 }}
									viewport={{ once: false, amount: 0.15 }}
									transition={{
										type: "spring",
										stiffness: 500,
										damping: 60,
										mass: 1,
									}}>
									<Card className="bg-primary/10 relative isolate flex min-h-[340px] w-full flex-col justify-center gap-0 overflow-hidden rounded-2xl border-0 p-4 shadow-none sm:p-8 lg:h-[400px] lg:p-10">
										<FeatureFormatValidateVisual />
									</Card>
								</motion.div>
							</div>

							{/* Block 2: Test APIs */}
							<div
								id="workflow-plan"
								className="flex scroll-mt-24 flex-col gap-6">
								<h3 className="heading-4 text-fg max-w-2xl font-medium">
									Test APIs without switching tools.{" "}
									<span className="text-fg-secondary">
										Send requests, inspect responses and troubleshoot endpoints.
									</span>
								</h3>
								<motion.div
									initial={{ opacity: 1, scale: 0.98, y: 40 }}
									whileInView={{ opacity: 1, scale: 1, y: 0 }}
									viewport={{ once: false, amount: 0.15 }}
									transition={{
										type: "spring",
										stiffness: 500,
										damping: 60,
										mass: 1,
									}}>
									<Card className="bg-primary/10 relative isolate flex min-h-[340px] w-full flex-col justify-center gap-0 overflow-hidden rounded-2xl border-0 p-4 shadow-none sm:p-8 lg:h-[400px] lg:p-10">
										<FeatureTestEndpointsVisual />
									</Card>
								</motion.div>
							</div>

							{/* Block 3: Save snippets */}
							<div
								id="workflow-track"
								className="flex scroll-mt-24 flex-col gap-6">
								<h3 className="heading-4 text-fg max-w-2xl font-medium">
									Keep your useful snippets close.{" "}
									<span className="text-fg-secondary">
										Save frequently used code, commands and references.
									</span>
								</h3>
								<motion.div
									initial={{ opacity: 1, scale: 0.98, y: 40 }}
									whileInView={{ opacity: 1, scale: 1, y: 0 }}
									viewport={{ once: false, amount: 0.15 }}
									transition={{
										type: "spring",
										stiffness: 500,
										damping: 60,
										mass: 1,
									}}>
									<Card className="bg-primary/10 relative isolate flex min-h-[340px] w-full flex-col justify-center gap-0 overflow-hidden rounded-2xl border-0 p-4 shadow-none sm:p-8 lg:h-[400px] lg:p-10">
										<FeatureSaveReuseVisual />
									</Card>
								</motion.div>
							</div>

							{/* Block 4: Debug issues */}
							<div
								id="workflow-ship"
								className="flex scroll-mt-24 flex-col gap-6">
								<h3 className="heading-4 text-fg max-w-2xl font-medium">
									Debug with less guesswork.{" "}
									<span className="text-fg-secondary">
										Identify errors, test expressions and troubleshoot common
										issues.
									</span>
								</h3>
								<motion.div
									initial={{ opacity: 1, scale: 0.98, y: 40 }}
									whileInView={{ opacity: 1, scale: 1, y: 0 }}
									viewport={{ once: false, amount: 0.15 }}
									transition={{
										type: "spring",
										stiffness: 500,
										damping: 60,
										mass: 1,
									}}>
									<Card className="bg-primary/10 relative isolate flex min-h-[340px] w-full flex-col justify-center gap-0 overflow-hidden rounded-2xl border-0 p-4 shadow-none sm:p-8 lg:h-[400px] lg:p-10">
										<FeatureInspectDebugVisual />
									</Card>
								</motion.div>
							</div>
						</div>
					</div>
				</section>

				<Divider />

				{/* 4-Column Metrics Strip */}
				<section className="border-soft mx-4 max-w-7xl border-x min-[1312px]:mx-auto">
					<div className="divide-soft grid grid-cols-1 divide-y lg:grid-cols-4 lg:divide-x lg:divide-y-0">
						{METRICS.map((metric) => (
							<div
								key={metric.label}
								className="flex flex-col gap-3 px-5 py-8 lg:px-10 lg:py-12">
								<p className="heading-2 text-fg font-medium tabular-nums">
									{metric.value}
								</p>
								<p className="text-fg-secondary text-sm">{metric.label}</p>
							</div>
						))}
					</div>
				</section>

				<Divider />

				{/* Stay in Sync Section */}
				<section
					id="sync"
					className="border-soft mx-4 max-w-7xl border-x min-[1312px]:mx-auto">
					<div className="grid lg:grid-cols-12 lg:items-stretch">
						<div className="flex min-w-0 flex-col justify-center px-5 py-14 lg:col-span-6 lg:pt-24 lg:pr-14 lg:pb-24 lg:pl-16">
							<div className="flex flex-col gap-8">
								<p className="text-primary text-xs font-medium">Workflow</p>
								<h2 className="heading-4 text-fg font-medium">
									Your daily workflow, simplified.{" "}
									<span className="text-fg-secondary">
										Track work, save references and use everyday tools in one
										place.
									</span>
								</h2>
							</div>

							<div className="mt-8 flex flex-col gap-5">
								{[
									{
										icon: "sparkles" as const,
										title: "Format & validate",
										description:
											"Clean up JSON, test expressions and check syntax in seconds.",
									},
									{
										icon: "inbox" as const,
										title: "Inspect & debug",
										description:
											"Send API requests, inspect payloads and troubleshoot errors faster.",
									},
									{
										icon: "users" as const,
										title: "Save & reuse",
										description:
											"Keep your go-to commands, queries and snippets within reach.",
									},
								].map((item) => (
									<div key={item.title} className="flex items-start gap-3.5">
										<span className="border-soft bg-fill1 text-fg inline-flex size-8 shrink-0 items-center justify-center rounded-lg border">
											<IconSlot
												slot={item.icon}
												className="size-4"
												strokeWidth={1.2}
											/>
										</span>
										<div className="flex flex-col gap-1">
											<p className="text-fg text-sm font-medium">
												{item.title}
											</p>
											<p className="text-fg-secondary text-sm font-normal">
												{item.description}
											</p>
										</div>
									</div>
								))}
							</div>
						</div>

						<div className="p-4 sm:p-6 lg:col-span-6">
							<div className="relative isolate flex h-[480px] w-full items-center justify-center overflow-hidden rounded-2xl [mask-image:radial-gradient(white,black)] p-4 sm:h-auto sm:min-h-[440px] sm:p-10 lg:ml-auto lg:h-[640px] lg:w-[604px] lg:p-12">
								<div
									aria-hidden="true"
									className="pointer-events-none absolute inset-0 dark:opacity-25"
									style={{
										background:
											"radial-gradient(circle at 18% 22%, rgba(251, 182, 206, 0.72), transparent 52%), radial-gradient(circle at 82% 20%, rgba(196, 181, 253, 0.7), transparent 50%), radial-gradient(circle at 42% 58%, rgba(167, 243, 208, 0.65), transparent 52%), radial-gradient(circle at 78% 82%, rgba(147, 197, 253, 0.75), transparent 52%), radial-gradient(circle at 20% 85%, rgba(253, 230, 138, 0.55), transparent 50%), #f8fafc",
									}}
								/>
								<img
									src="/gradient-grain.webp"
									alt=""
									className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30 mix-blend-overlay"
								/>
								<div
									aria-hidden="true"
									className="bg-primary pointer-events-none absolute inset-0 opacity-80 mix-blend-color"
								/>
								<motion.div
									className="relative z-10 w-full max-w-[440px]"
									initial={{ opacity: 1, scale: 0.98, y: 40 }}
									whileInView={{ opacity: 1, scale: 1, y: 0 }}
									viewport={{ once: false, amount: 0.15 }}
									transition={{
										type: "spring",
										stiffness: 500,
										damping: 60,
										mass: 1,
									}}>
									<CommandPaletteVisual />
								</motion.div>
							</div>
						</div>
					</div>
				</section>

				<Divider />

				{/* Customer Stories */}
				<section
					id="stories"
					className="border-soft mx-4 flex max-w-7xl flex-col gap-10 border-x px-5 py-16 min-[1312px]:mx-auto sm:gap-14 lg:px-16 lg:py-[120px]">
					<div className="flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
						<div className="flex flex-col gap-5">
							<p className="text-primary text-xs font-medium">Highlights</p>
							<h2 className="heading-3 text-fg max-w-3xl font-medium">
								The little things{" "}
								<span className="text-fg-secondary">
									that make development easier.
								</span>
							</h2>
						</div>
						<Button
							asChild
							variant="link"
							color="neutral"
							size="sm"
							className="font-normal">
							<a href="#stories">
								All features
								<IconSlot slot="arrow-right" className="size-3.5" />
							</a>
						</Button>
					</div>

					<div className="grid gap-5 md:grid-cols-3">
						{CASE_STUDIES.map((story) => (
							<motion.div
								key={story.company}
								whileHover={
									isDesktop
										? {
												scale: 1.02,
												y: -3,
												zIndex: 10,
												boxShadow: "0px 20px 40px -24px rgba(21, 23, 28, 0.14)",
											}
										: undefined
								}
								transition={{ type: "spring", bounce: 0, duration: 0.35 }}
								className="relative h-full rounded-xl pb-px">
								<Card className="border-soft bg-elevation-level1 flex h-full cursor-pointer flex-col justify-between gap-[18px] border px-3 pt-3 pb-6 shadow-none">
									<StoryThumbnail industry={story.industry} />
									<div className="flex flex-1 flex-col justify-between gap-3.5 px-2">
										<div className="flex flex-col gap-3.5">
											<div className="flex items-center justify-between gap-2 text-xs">
												<span className="text-fg font-medium">
													{story.company}
												</span>
												<span className="text-fg-secondary">
													{story.industry}
												</span>
											</div>
											<p className="heading-6 text-fg font-medium">
												{story.title}
											</p>
										</div>
										<div className="border-soft flex items-baseline gap-2 border-t pt-3">
											<span className="heading-6 text-primary font-medium tabular-nums">
												{story.metricValue}
											</span>
											<span className="text-fg-secondary text-xs">
												{story.metricLabel}
											</span>
										</div>
									</div>
								</Card>
							</motion.div>
						))}
					</div>
				</section>

				<Divider />

				{/* Centered Pull Quote */}
				<div className="border-soft mx-4 max-w-7xl border-x min-[1312px]:mx-auto">
					<section className="mx-auto flex max-w-[1248px] flex-col items-center gap-6 px-5 py-16 text-center sm:gap-8 lg:px-16 lg:py-28">
						<IconSlot slot="quote" className="text-primary size-8 shrink-0" />
						<h2 className="heading-3 text-fg max-w-4xl font-medium">
							We used to spend more time switching between tools than actually
							getting things done. Now the everyday stuff just works.
						</h2>
						<p className="text-xs">
							<span className="text-fg font-medium">
								Senior Software Engineer
							</span>{" "}
							<span className="text-fg-secondary">
								· Developer Platform Team
							</span>
						</p>
					</section>
				</div>

				<Divider />

				{/* 4-Column Pricing Section */}
				<div className="border-soft mx-4 max-w-7xl border-x min-[1312px]:mx-auto">
					<section
						id="pricing"
						className="mx-auto flex max-w-[1248px] flex-col gap-10 px-5 py-16 sm:gap-14 lg:px-16 lg:py-[120px]">
						<div className="mx-auto flex max-w-2xl flex-col items-center gap-5 text-center">
							<p className="text-primary text-xs font-medium">Pricing</p>
							<h2 className="heading-3 text-fg font-medium">
								Tools for every developer.{" "}
								<span className="text-fg-secondary">
									Start free. Unlock more as you grow.
								</span>
							</h2>
						</div>

						<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
							{PRICING_TIERS.map((tier) => (
								<motion.div
									key={tier.name}
									whileHover={
										isDesktop
											? {
													scale: 1.02,
													y: -3,
													zIndex: 10,
													boxShadow:
														"0px 20px 40px -24px rgba(21, 23, 28, 0.14)",
												}
											: undefined
									}
									transition={{ type: "spring", bounce: 0, duration: 0.35 }}
									className="relative h-full rounded-xl pb-px">
									<Card className="border-soft bg-elevation-level1 flex h-full flex-col gap-5 border p-6 shadow-none">
										<div className="flex flex-col gap-5">
											<div className="flex flex-col gap-5">
												<div className="flex items-center justify-between gap-2">
													<CardTitle className="heading-6 text-fg font-medium">
														{tier.name}
													</CardTitle>
													{tier.popular && (
														<Badge variant="strong" color="primary" size="sm">
															Popular
														</Badge>
													)}
												</div>
												<CardDescription className="text-fg-secondary text-sm font-normal">
													{tier.description}
												</CardDescription>
											</div>

											<div>
												{tier.price === "Custom" ? (
													<div>
														<span className="heading-2 text-fg block font-medium">
															{tier.price}
														</span>
													</div>
												) : (
													<div className="flex items-baseline gap-2">
														<span className="heading-2 text-fg font-medium tabular-nums">
															{tier.price}
														</span>
														<span className="text-fg-secondary text-xs">
															{tier.period}
														</span>
													</div>
												)}
											</div>

											<MotionButton
												color="neutral"
												variant="strong"
												whileTap="tap"
												variants={{
													tap: {
														boxShadow:
															"inset 0px 2px 4px 0px rgba(0, 0, 0, 0.25)",
													},
												}}
												transition={{
													type: "spring",
													bounce: 0,
													duration: 0.25,
												}}
												className="hover:bg-primary! hover:text-primary-fg! w-full transition-colors duration-200">
												<motion.span
													className="inline-block"
													variants={{ tap: { scale: 0.97 } }}
													transition={{
														type: "spring",
														bounce: 0,
														duration: 0.25,
													}}>
													{tier.cta}
												</motion.span>
											</MotionButton>
										</div>

										<div className="flex flex-col gap-2.5">
											{tier.features.map((feat) => (
												<div
													key={feat}
													className="flex items-center gap-2 text-xs">
													<IconSlot
														slot="check"
														className="text-primary size-3.5 shrink-0"
													/>
													<span className="text-fg-secondary">{feat}</span>
												</div>
											))}
										</div>
									</Card>
								</motion.div>
							))}
						</div>
					</section>
				</div>

				<Divider />

				{/* FAQ Section */}
				<div className="border-soft mx-4 max-w-7xl border-x min-[1312px]:mx-auto">
					<section
						id="faq"
						className="mx-auto max-w-[1248px] px-5 py-16 lg:px-16 lg:py-[120px]">
						<div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
							<div className="flex flex-col items-start gap-6 lg:col-span-4">
								<p className="text-primary text-xs font-medium">Questions</p>
								<h2 className="heading-3 text-fg font-medium">
									Got questions? We&apos;ve got answers.
								</h2>
								<p className="text-fg-secondary text-sm">
									Can&apos;t find what you need? Our team replies within one
									working day.
								</p>
								<MotionButton
									variant="outline"
									color="neutral"
									whileTap="tap"
									variants={{
										tap: {
											boxShadow: "inset 0px 2px 4px 0px rgba(0, 0, 0, 0.08)",
										},
									}}
									transition={{ type: "spring", bounce: 0, duration: 0.25 }}>
									<motion.span
										className="inline-block"
										variants={{ tap: { scale: 0.97 } }}
										transition={{ type: "spring", bounce: 0, duration: 0.25 }}>
										Contact us
									</motion.span>
								</MotionButton>
							</div>

							<div className="lg:col-span-8">
								<Accordion
									type="single"
									collapsible
									variant="open"
									indicator="plus-minus"
									className="border-soft border-y">
									{FAQ_ITEMS.map((item) => (
										<AccordionItem
											key={item.value}
											value={item.value}
											className="border-soft">
											<AccordionTrigger className="group heading-6 text-fg gap-4 py-[22px] max-lg:text-[18px] max-lg:leading-6 [&>.AccordionPlus]:hidden">
												{item.question}
												<IconButton
													asChild
													variant="outline"
													color="neutral"
													size="xs"
													className="group-data-[state=open]:bg-fill2! pointer-events-none shrink-0 transition-colors group-data-[state=open]:border-transparent!">
													<span>
														<IconSlot
															slot="plus"
															className="size-3.5 transition-transform duration-200 group-data-[state=open]:rotate-45"
														/>
													</span>
												</IconButton>
											</AccordionTrigger>
											<AccordionContent className="text-fg-secondary pb-5 text-sm">
												{item.answer}
											</AccordionContent>
										</AccordionItem>
									))}
								</Accordion>
							</div>
						</div>
					</section>
				</div>

				<Divider />

				{/* Changelog List */}
				<div className="border-soft mx-4 max-w-7xl border-x min-[1312px]:mx-auto">
					<section
						id="changelog"
						className="mx-auto flex max-w-[1248px] flex-col gap-10 px-5 py-16 sm:gap-14 lg:px-16 lg:py-[120px]">
						<div className="flex flex-wrap items-end justify-between gap-10">
							<div className="flex flex-col gap-5">
								<p className="text-primary text-xs font-medium">Changelog</p>
								<h2 className="heading-3 text-fg max-w-3xl font-medium">
									Fresh updates.{" "}
									<span className="text-fg-secondary">
										Better developer tools.
									</span>
								</h2>
							</div>
							<Button
								asChild
								variant="link"
								color="neutral"
								size="sm"
								className="font-normal">
								<a href="#changelog">
									See every update
									<IconSlot slot="arrow-right" className="size-3.5" />
								</a>
							</Button>
						</div>

						<div className="divide-soft border-soft divide-y border-y">
							{CHANGELOG_RELEASES.map((release) => (
								<div key={release.badge}>
									<motion.div
										whileHover={isDesktop ? { scale: 1.04 } : undefined}
										transition={{ type: "spring", bounce: 0, duration: 0.35 }}
										className="grid cursor-pointer items-start gap-6 py-8 lg:grid-cols-12 lg:gap-12">
										<div className="flex flex-row items-center gap-3 lg:col-span-2 lg:flex-col lg:items-start lg:gap-2.5">
											<span className="text-fg-secondary text-xs">
												{release.date}
											</span>
											<Badge color="neutral" variant="soft" size="sm">
												{release.badge}
											</Badge>
										</div>
										<div className="flex flex-col gap-2.5 lg:col-span-6">
											<span className="text-primary inline-flex items-center gap-1.5 text-xs font-medium">
												<span className="bg-primary inline-block size-1.5 rounded-full" />
												{release.status}
											</span>
											<h3 className="heading-6 text-fg font-medium">
												{release.title}
											</h3>
											<p className="text-fg-secondary text-sm">
												{release.description}
											</p>
										</div>
										<div className="lg:col-span-4">
											<motion.div
												initial={{ opacity: 1, scale: 0.96, y: 40 }}
												whileInView={{ opacity: 1, scale: 1, y: 0 }}
												viewport={{ once: false, amount: 0.15 }}
												transition={{
													type: "spring",
													stiffness: 500,
													damping: 60,
													mass: 1,
												}}>
												<ChangelogThumbnail badge={release.badge} />
											</motion.div>
										</div>
									</motion.div>
								</div>
							))}
						</div>
					</section>
				</div>

				<Divider />

				{/* Bottom CTA Banner */}
				<div className="border-soft mx-4 max-w-7xl border-x min-[1312px]:mx-auto">
					<section className="p-4 sm:p-6">
						<motion.div
							className="pb-px"
							initial={{ opacity: 1, scale: 0.94, y: 40 }}
							whileInView={{ opacity: 1, scale: 1, y: 0 }}
							viewport={{ once: false, amount: 0.15 }}
							transition={{
								type: "spring",
								stiffness: 500,
								damping: 60,
								mass: 1,
							}}>
							<Card className="border-soft relative isolate flex h-[395px] w-full flex-col items-center justify-center overflow-hidden rounded-2xl border [mask-image:radial-gradient(white,black)] px-6 py-16 text-center shadow-none sm:h-auto sm:min-h-[400px] sm:px-12 lg:h-[466px]">
								<div
									aria-hidden="true"
									className="pointer-events-none absolute inset-0 dark:opacity-25"
									style={{
										background:
											"linear-gradient(180deg, rgba(147, 197, 253, 0.72) 0%, rgba(196, 181, 253, 0.58) 55%, rgba(244, 182, 210, 0.72) 100%)",
									}}
								/>
								<img
									src="/preview-15-sky.jpg"
									alt=""
									className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55 mix-blend-soft-light"
								/>
								<div
									aria-hidden="true"
									className="bg-primary pointer-events-none absolute inset-0 opacity-80 mix-blend-color"
								/>
								<div className="relative z-10 flex flex-col items-center gap-6">
									<h2 className="heading-1 text-fg">
										Build better. Work smarter.
									</h2>
									<p className="text-fg mx-auto max-w-md text-base font-medium">
										All your everyday developer tools, right where you need
										them.
									</p>
									<div className="flex flex-wrap items-center justify-center gap-3">
										<MotionButton
											variant="outline"
											color="neutral"
											size="lg"
											whileTap="tap"
											variants={{
												tap: {
													boxShadow:
														"inset 0px 2px 4px 0px rgba(0, 0, 0, 0.08)",
												},
											}}
											transition={{
												type: "spring",
												bounce: 0,
												duration: 0.25,
											}}>
											<motion.span
												className="inline-block"
												variants={{ tap: { scale: 0.97 } }}
												transition={{
													type: "spring",
													bounce: 0,
													duration: 0.25,
												}}>
												Book a demo
											</motion.span>
										</MotionButton>
										<MotionButton
											color="neutral"
											variant="strong"
											size="lg"
											className="hover:bg-primary! hover:text-primary-fg! transition-colors duration-200"
											whileTap="tap"
											variants={{
												tap: {
													boxShadow:
														"inset 0px 2px 4px 0px rgba(0, 0, 0, 0.25)",
												},
											}}
											transition={{
												type: "spring",
												bounce: 0,
												duration: 0.25,
											}}>
											<motion.span
												className="inline-block"
												variants={{ tap: { scale: 0.97 } }}
												transition={{
													type: "spring",
													bounce: 0,
													duration: 0.25,
												}}>
												Start for free
											</motion.span>
										</MotionButton>
									</div>
								</div>
							</Card>
						</motion.div>
					</section>
				</div>
			</main>

			{/* Footer */}
			<footer className="border-soft bg-bg border-t">
				<div className="border-soft mx-4 max-w-7xl border-x min-[1312px]:mx-auto">
					<div className="mx-auto max-w-[1248px] px-5 pt-12 pb-4 sm:pt-16 sm:pb-8 lg:px-16 lg:pt-20 lg:pb-16">
						<div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-12">
							<div className="flex flex-col items-start gap-5 lg:w-[496px] lg:shrink-0">
								<RadianLogo />
								<p className="text-fg-secondary max-w-xs text-sm font-medium">
									The everyday toolkit for software developers. Coding,
									debugging and testing in one place.
								</p>
								<Badge color="neutral" variant="outline" size="md">
									<BadgeDot className="bg-primary" />
									All systems normal
								</Badge>
							</div>

							<div className="grid grid-cols-1 gap-8 sm:gap-10 lg:flex-1 lg:grid-cols-3 lg:gap-12">
								<div className="flex flex-col gap-3.5 text-sm">
									<span className="font-heading text-fg text-xs font-medium">
										Product
									</span>
									<a
										href="#workflow"
										className="text-fg-secondary hover:text-fg -mx-2 inline-flex h-8 items-center p-2 md:mx-0 md:inline md:h-auto md:p-0">
										Features
									</a>
									<a
										href="#pricing"
										className="text-fg-secondary hover:text-fg -mx-2 inline-flex h-8 items-center p-2 md:mx-0 md:inline md:h-auto md:p-0">
										Pricing
									</a>
									<a
										href="#changelog"
										className="text-fg-secondary hover:text-fg -mx-2 inline-flex h-8 items-center p-2 md:mx-0 md:inline md:h-auto md:p-0">
										Changelog
									</a>
								</div>

								<div className="flex flex-col gap-3.5 text-sm">
									<span className="font-heading text-fg text-xs font-medium">
										Company
									</span>
									<a
										href="#stories"
										className="text-fg-secondary hover:text-fg -mx-2 inline-flex h-8 items-center p-2 md:mx-0 md:inline md:h-auto md:p-0">
										Customers
									</a>
									<a
										href="#faq"
										className="text-fg-secondary hover:text-fg -mx-2 inline-flex h-8 items-center p-2 md:mx-0 md:inline md:h-auto md:p-0">
										Contact
									</a>
									<a
										href="#top"
										className="text-fg-secondary hover:text-fg -mx-2 inline-flex h-8 items-center p-2 md:mx-0 md:inline md:h-auto md:p-0">
										Book a demo
									</a>
								</div>

								<div className="flex flex-col gap-3.5 text-sm">
									<span className="font-heading text-fg text-xs font-medium">
										Follow
									</span>
									<a
										href="#top"
										className="text-fg-secondary hover:text-fg -mx-2 inline-flex h-8 items-center p-2 md:mx-0 md:inline md:h-auto md:p-0">
										X (Twitter)
									</a>
									<a
										href="#top"
										className="text-fg-secondary hover:text-fg -mx-2 inline-flex h-8 items-center p-2 md:mx-0 md:inline md:h-auto md:p-0">
										LinkedIn
									</a>
									<a
										href="#top"
										className="text-fg-secondary hover:text-fg -mx-2 inline-flex h-8 items-center p-2 md:mx-0 md:inline md:h-auto md:p-0">
										GitHub
									</a>
								</div>
							</div>
						</div>
					</div>

					<div className="pointer-events-none overflow-hidden pb-1 select-none sm:pb-1.5">
						<p className="font-heading text-fg-tertiary/20 [mask-image:linear-gradient(to_bottom,transparent_0%,rgba(0,0,0,0.55)_65%,black_100%)] text-center text-[26vw] leading-[0.76] font-semibold tracking-tight sm:text-[27vw] xl:text-[360px]">
							Radian
						</p>
					</div>
				</div>

				<div className="border-soft border-t">
					<div className="border-soft mx-4 max-w-7xl border-x min-[1312px]:mx-auto">
						<div className="text-fg-secondary mx-auto flex max-w-[1248px] flex-col items-start gap-2 px-5 py-5 text-xs sm:flex-row sm:items-center sm:justify-between sm:gap-4 lg:px-16">
							<span>© 2026 Radian, Inc. All rights reserved.</span>
							<span>Made for teams that ship.</span>
						</div>
					</div>
				</div>
			</footer>
		</div>
	)
}
