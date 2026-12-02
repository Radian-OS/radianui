"use client"

import * as React from "react"
import { motion } from "motion/react"
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { cn } from "@/lib/utils"
import { IconSlot } from "@/registry/icon/icon-library"
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/registry/ui/accordion"
import { Avatar, AvatarFallback, AvatarImage } from "@/registry/ui/avatar"
import { Badge, BadgeDot } from "@/registry/ui/badge"
import { Button, IconButton } from "@/registry/ui/button"
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/registry/ui/card"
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
} from "@/registry/ui/dropdown-menu"
import { Input, InputWrapper } from "@/registry/ui/input"
import {
	NavigationMenu,
	NavigationMenuContent,
	NavigationMenuItem,
	NavigationMenuLink,
	NavigationMenuList,
	NavigationMenuTrigger,
	navigationMenuTriggerStyle,
} from "@/registry/ui/navigation-menu"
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/ui/tabs"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/registry/ui/tooltip"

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
		name: "Vercel",
		light:
			"https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@main/packages/brand-logos/src/light/neutral/dev/wordmark/vercel.svg",
		dark: "https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@main/packages/brand-logos/src/dark/neutral/dev/wordmark/vercel.svg",
	},
	{
		name: "Linear",
		light:
			"https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@main/packages/brand-logos/src/light/neutral/productivity/wordmark/linear.svg",
		dark: "https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@main/packages/brand-logos/src/dark/neutral/productivity/wordmark/linear.svg",
	},
	{
		name: "Supabase",
		light:
			"https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@main/packages/brand-logos/src/light/neutral/dev/wordmark/supabase.svg",
		dark: "https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@main/packages/brand-logos/src/dark/neutral/dev/wordmark/supabase.svg",
	},
	{
		name: "Raycast",
		light:
			"https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@main/packages/brand-logos/src/light/neutral/productivity/wordmark/raycast.svg",
		dark: "https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@main/packages/brand-logos/src/dark/neutral/productivity/wordmark/raycast.svg",
	},
	{
		name: "Resend",
		light:
			"https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@main/packages/brand-logos/src/light/neutral/dev/wordmark/resend.svg",
		dark: "https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@main/packages/brand-logos/src/dark/neutral/dev/wordmark/resend.svg",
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
	{ value: "4,000+", label: "Active shipping teams" },
	{ value: "62%", label: "Faster cycle planning" },
	{ value: "2.4x", label: "More predictable releases" },
	{ value: "99.98%", label: "Sync & webhook uptime" },
]

const CASE_STUDIES = [
	{
		company: "Northstar",
		title: "How Northstar cut weekly planning meetings by 4 hours per squad.",
		metric: "-68% meeting time",
		avatar:
			"https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@v1.0.2/packages/uncompressed-avatars/src/3.png",
		author: "Elena Vance, VP Product",
	},
	{
		company: "Kinetix",
		title:
			"Shipping 38 consecutive weekly releases with zero slipped milestones.",
		metric: "38-week streak",
		avatar:
			"https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@v1.0.2/packages/uncompressed-avatars/src/4.png",
		author: "Marcus Reid, CTO",
	},
	{
		company: "LatticeFlow",
		title: "Connecting 120 engineers across 6 time zones to one live roadmap.",
		metric: "120+ engineers",
		avatar:
			"https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@v1.0.2/packages/uncompressed-avatars/src/5.png",
		author: "Priya Nair, Head of Eng",
	},
]

const PRICING_TIERS = [
	{
		name: "Free",
		monthly: "$0",
		annual: "$0",
		description: "For small teams getting their first roadmap live.",
		cta: "Get started",
		popular: false,
		features: [
			"Up to 5 team members",
			"Unlimited roadmaps & cycles",
			"GitHub & Slack integration",
			"Community support",
		],
	},
	{
		name: "Starter",
		monthly: "$12",
		annual: "$10",
		description: "For growing product teams shipping every week.",
		cta: "Start free trial",
		popular: true,
		features: [
			"Unlimited team members",
			"Automated cycle digests",
			"Custom release notes",
			"Priority email support",
		],
	},
	{
		name: "Business",
		monthly: "$24",
		annual: "$20",
		description: "For multi-squad orgs managing cross-team dependencies.",
		cta: "Start free trial",
		popular: false,
		features: [
			"Cross-team dependency graph",
			"Velocity & scope analytics",
			"Guest stakeholder views",
			"SAML SSO & audit logs",
		],
	},
	{
		name: "Enterprise",
		monthly: "Custom",
		annual: "Custom",
		description: "For organizations requiring dedicated governance and SLAs.",
		cta: "Contact sales",
		popular: false,
		features: [
			"SCIM provisioning & DPA",
			"Dedicated solutions engineer",
			"99.99% uptime SLA",
			"Custom retention policies",
		],
	},
]

const FAQ_ITEMS = [
	{
		value: "import",
		question: "Can we import existing issues from Linear or Jira?",
		answer:
			"Yes. Ondrel includes one-click importers for Linear, Jira, and GitHub Issues, preserving assignees, labels, comments, and cycle history.",
	},
	{
		value: "pricing",
		question: "How does per-member pricing work as we grow?",
		answer:
			"You only pay for active editors. Read-only stakeholders, executives, and guest viewers are always free.",
	},
	{
		value: "sync",
		question: "Is GitHub sync bi-directional?",
		answer:
			"Yes. Linking a pull request automatically updates the issue state when PRs open, pass CI, or merge to main.",
	},
	{
		value: "security",
		question: "What security certifications does Ondrel hold?",
		answer:
			"Ondrel is SOC 2 Type II certified, encrypts all data in transit and at rest, and supports SAML SSO and SCIM on Business and Enterprise plans.",
	},
	{
		value: "trial",
		question: "Is there a free trial for paid plans?",
		answer:
			"Every workspace starts with a 14-day free trial of Business features with no credit card required.",
	},
]

const CHANGELOG_RELEASES = [
	{
		date: "May 14, 2026",
		badge: "v2.4",
		title: "Cycle Autopilot & Risk Forecasting",
		description:
			"Automatically surface blocked dependencies and scope creep 72 hours before a sprint ends.",
	},
	{
		date: "May 7, 2026",
		badge: "v2.3",
		title: "Bi-directional Slack Thread Triage",
		description:
			"Turn any Slack message into a tracked roadmap item with live status synced back to the thread.",
	},
	{
		date: "Apr 29, 2026",
		badge: "v2.2",
		title: "Custom Stakeholder Portal",
		description:
			"Share live milestone progress with customers and leadership without exposing internal backlog noise.",
	},
	{
		date: "Apr 21, 2026",
		badge: "v2.1",
		title: "Instant Release Note Drafting",
		description:
			"Generate clean customer-facing changelogs directly from merged pull requests and closed cycles.",
	},
]

export default function Preview15Page() {
	const [roadmapSearch, setRoadmapSearch] = React.useState("")
	const [selectedRoadmapId, setSelectedRoadmapId] = React.useState(
		ROADMAP_ITEMS[0].id
	)
	const [billingCycle, setBillingCycle] = React.useState<"monthly" | "annual">(
		"monthly"
	)

	const filteredRoadmap = React.useMemo(() => {
		const q = roadmapSearch.trim().toLowerCase()
		if (!q) return ROADMAP_ITEMS
		return ROADMAP_ITEMS.filter(
			(item) =>
				item.title.toLowerCase().includes(q) ||
				item.team.toLowerCase().includes(q) ||
				item.id.toLowerCase().includes(q)
		)
	}, [roadmapSearch])

	const activeRoadmapItem =
		ROADMAP_ITEMS.find((i) => i.id === selectedRoadmapId) ?? ROADMAP_ITEMS[0]

	return (
		<div className="bg-bg text-fg font-body min-h-screen w-full overflow-x-hidden">
			{/* Top Navbar */}
			<header className="border-soft bg-bg sticky top-0 z-30 border-b">
				<div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
					<a href="#top" className="inline-flex shrink-0 items-center">
						<RadianLogo />
					</a>

					<NavigationMenu viewport={false} className="hidden md:flex">
						<NavigationMenuList className="items-center">
							<NavigationMenuItem>
								<NavigationMenuTrigger>Template</NavigationMenuTrigger>
								<NavigationMenuContent className="p-0 group-data-[viewport=false]/navigation-menu:rounded-lg">
									<div className="grid w-fit max-w-[calc(100vw-2rem)] grid-cols-1 gap-2 p-2 sm:grid-cols-[300px_231px]">
										<div className="flex flex-col gap-0.5">
											<span className="text-fg-tertiary px-2 py-1 text-xs font-medium">
												Pages
											</span>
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
												<NavigationMenuLink
													key={item.title}
													href="#top"
													className="rounded-lg p-2">
													<div className="flex items-start gap-2.5">
														<span className="border-soft bg-fill1 text-fg-secondary inline-flex size-8 shrink-0 items-center justify-center rounded-md border">
															<IconSlot slot="box" className="size-4" />
														</span>
														<div>
															<div className="text-fg text-sm leading-tight font-medium">
																{item.title}
															</div>
															<p className="text-fg-secondary text-xs leading-snug">
																{item.desc}
															</p>
														</div>
													</div>
												</NavigationMenuLink>
											))}
										</div>
										<Card className="border-soft bg-fill1 flex h-[336px] w-[231px] flex-col justify-between overflow-hidden rounded-lg border p-2 shadow-none">
											<div className="bg-fill2 flex-1 rounded-lg" />
											<div className="pt-2">
												<div className="text-fg text-sm font-semibold">
													Get Template
												</div>
												<p className="text-fg-secondary mt-0.5 text-xs">
													You&apos;ll be redirected to secure checkout provided
													by Polar.
												</p>
											</div>
										</Card>
									</div>
								</NavigationMenuContent>
							</NavigationMenuItem>

							<NavigationMenuItem>
								<NavigationMenuTrigger>Platform</NavigationMenuTrigger>
								<NavigationMenuContent className="p-0 group-data-[viewport=false]/navigation-menu:rounded-lg">
									<div className="grid w-fit max-w-[calc(100vw-2rem)] grid-cols-1 gap-2 p-2 lg:grid-cols-[240px_240px_231px]">
										<div className="flex flex-col gap-0.5">
											<span className="text-fg-tertiary px-2 py-1 text-xs font-medium">
												Product
											</span>
											{[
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
											].map((item) => (
												<NavigationMenuLink
													key={item.title}
													href="#workflow"
													className="rounded-lg p-2">
													<div className="flex items-start gap-2.5">
														<span className="border-soft bg-fill1 text-fg-secondary inline-flex size-8 shrink-0 items-center justify-center rounded-md border">
															<IconSlot slot={item.icon} className="size-4" />
														</span>
														<div>
															<div className="text-fg text-sm leading-tight font-medium">
																{item.title}
															</div>
															<p className="text-fg-secondary text-xs leading-snug">
																{item.desc}
															</p>
														</div>
													</div>
												</NavigationMenuLink>
											))}
										</div>

										<div className="flex flex-col gap-0.5">
											<span className="text-fg-tertiary px-2 py-1 text-xs font-medium">
												Solutions
											</span>
											{[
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
													isNew: true,
												},
												{
													title: "Security",
													desc: "Protect data with safeguards.",
													icon: "shield" as const,
												},
											].map((item) => (
												<NavigationMenuLink
													key={item.title}
													href="#sync"
													className="rounded-lg p-2">
													<div className="flex items-start gap-2.5">
														<span className="border-soft bg-fill1 text-fg-secondary inline-flex size-8 shrink-0 items-center justify-center rounded-md border">
															<IconSlot slot={item.icon} className="size-4" />
														</span>
														<div>
															<div className="flex items-center gap-1.5 text-sm leading-tight font-medium">
																<span className="text-fg">{item.title}</span>
																{item.isNew && (
																	<Badge color="neutral" size="sm">
																		NEW
																	</Badge>
																)}
															</div>
															<p className="text-fg-secondary text-xs leading-snug">
																{item.desc}
															</p>
														</div>
													</div>
												</NavigationMenuLink>
											))}
										</div>

										<Card className="border-soft bg-fill1 flex h-[336px] w-[231px] flex-col justify-between rounded-lg border p-2 shadow-none">
											<div className="bg-fill2 flex-1 rounded-lg" />
											<div className="pt-2">
												<div className="text-fg text-sm font-semibold">
													Download Radian
												</div>
												<p className="text-fg-secondary mt-0.5 text-xs">
													Install the desktop app on your Mac or Windows system.
												</p>
											</div>
										</Card>
									</div>
								</NavigationMenuContent>
							</NavigationMenuItem>

							<NavigationMenuItem>
								<NavigationMenuTrigger>Resources</NavigationMenuTrigger>
								<NavigationMenuContent className="p-0 group-data-[viewport=false]/navigation-menu:rounded-lg">
									<div className="grid w-fit max-w-[calc(100vw-2rem)] grid-cols-1 gap-2 p-2 lg:grid-cols-[220px_220px_231px_231px]">
										<div className="flex flex-col gap-0.5">
											<span className="text-fg-tertiary px-2 py-1 text-xs font-medium">
												Updates
											</span>
											{[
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
													isNew: true,
												},
												{
													title: "Status",
													desc: "Platform uptime and incidents.",
													icon: "clock" as const,
												},
											].map((item) => (
												<NavigationMenuLink
													key={item.title}
													href="#changelog"
													className="rounded-lg p-2">
													<div className="flex items-start gap-2.5">
														<span className="border-soft bg-fill1 text-fg-secondary inline-flex size-8 shrink-0 items-center justify-center rounded-md border">
															<IconSlot slot={item.icon} className="size-4" />
														</span>
														<div>
															<div className="flex items-center gap-1.5 text-sm leading-tight font-medium">
																<span className="text-fg">{item.title}</span>
																{item.isNew && (
																	<Badge color="neutral" size="sm">
																		NEW
																	</Badge>
																)}
															</div>
															<p className="text-fg-secondary text-xs leading-snug">
																{item.desc}
															</p>
														</div>
													</div>
												</NavigationMenuLink>
											))}
										</div>

										<div className="flex flex-col gap-0.5">
											<span className="text-fg-tertiary px-2 py-1 text-xs font-medium">
												Learn
											</span>
											{[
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
											].map((item) => (
												<NavigationMenuLink
													key={item.title}
													href="#faq"
													className="rounded-lg p-2">
													<div className="flex items-start gap-2.5">
														<span className="border-soft bg-fill1 text-fg-secondary inline-flex size-8 shrink-0 items-center justify-center rounded-md border">
															<IconSlot slot={item.icon} className="size-4" />
														</span>
														<div>
															<div className="text-fg text-sm leading-tight font-medium">
																{item.title}
															</div>
															<p className="text-fg-secondary text-xs leading-snug">
																{item.desc}
															</p>
														</div>
													</div>
												</NavigationMenuLink>
											))}
										</div>

										<Card className="border-soft bg-fill1 flex h-[336px] w-[231px] flex-col justify-between rounded-lg border p-2 shadow-none">
											<div className="bg-fill2 flex-1 rounded-lg" />
											<div className="pt-2">
												<div className="text-fg text-sm font-semibold">
													Help Center
												</div>
												<p className="text-fg-secondary mt-0.5 text-xs">
													Access help channels, explore FAQs, or reach the right
													team.
												</p>
											</div>
										</Card>

										<Card className="border-soft bg-fill1 flex h-[336px] w-[231px] flex-col justify-between rounded-lg border p-2 shadow-none">
											<div className="bg-fill2 flex-1 rounded-lg" />
											<div className="pt-2">
												<div className="text-fg text-sm font-semibold">
													Documentation
												</div>
												<p className="text-fg-secondary mt-0.5 text-xs">
													Technical guides for APIs, integrations, and
													workflows.
												</p>
											</div>
										</Card>
									</div>
								</NavigationMenuContent>
							</NavigationMenuItem>

							<NavigationMenuItem>
								<NavigationMenuTrigger>Company</NavigationMenuTrigger>
								<NavigationMenuContent className="p-0 group-data-[viewport=false]/navigation-menu:rounded-lg">
									<div className="grid w-fit max-w-[calc(100vw-2rem)] grid-cols-1 gap-2 p-2 lg:grid-cols-[240px_240px_231px]">
										<div className="flex flex-col gap-0.5">
											<span className="text-fg-tertiary px-2 py-1 text-xs font-medium">
												About
											</span>
											{[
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
											].map((item) => (
												<NavigationMenuLink
													key={item.title}
													href="#stories"
													className="rounded-lg p-2">
													<div className="flex items-start gap-2.5">
														<span className="border-soft bg-fill1 text-fg-secondary inline-flex size-8 shrink-0 items-center justify-center rounded-md border">
															<IconSlot slot={item.icon} className="size-4" />
														</span>
														<div>
															<div className="text-fg text-sm leading-tight font-medium">
																{item.title}
															</div>
															<p className="text-fg-secondary text-xs leading-snug">
																{item.desc}
															</p>
														</div>
													</div>
												</NavigationMenuLink>
											))}
										</div>

										<div className="flex flex-col gap-0.5">
											<span className="text-fg-tertiary px-2 py-1 text-xs font-medium">
												Connect
											</span>
											{[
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
											].map((item) => (
												<NavigationMenuLink
													key={item.title}
													href="#faq"
													className="rounded-lg p-2">
													<div className="flex items-start gap-2.5">
														<span className="border-soft bg-fill1 text-fg-secondary inline-flex size-8 shrink-0 items-center justify-center rounded-md border">
															<IconSlot slot={item.icon} className="size-4" />
														</span>
														<div>
															<div className="flex items-center gap-1.5 text-sm leading-tight font-medium">
																<span className="text-fg">{item.title}</span>
																{item.badge && (
																	<Badge color="neutral" size="sm">
																		{item.badge}
																	</Badge>
																)}
															</div>
															<p className="text-fg-secondary text-xs leading-snug">
																{item.desc}
															</p>
														</div>
													</div>
												</NavigationMenuLink>
											))}
										</div>

										<Card className="border-soft bg-fill1 flex h-[336px] w-[231px] flex-col justify-between rounded-lg border p-2 shadow-none">
											<div className="bg-fill2 flex-1 rounded-lg" />
											<div className="pt-2">
												<div className="text-fg text-sm font-semibold">
													Latest Stories
												</div>
												<p className="text-fg-secondary mt-0.5 text-xs">
													Read from our Blog for updates, insights and company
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
						<Button variant="ghost" color="neutral" size="sm">
							Sign in
						</Button>
						<Button color="primary" size="sm">
							Start for free
						</Button>
					</div>
				</div>
			</header>

			<main id="top" className="border-soft mx-auto max-w-7xl border-x">
				{/* Hero Section */}
				<section className="px-4 pt-14 pb-16 sm:px-6 lg:pt-20">
					<div className="mx-auto flex max-w-3xl flex-col items-center text-center">
						<motion.div
							whileHover={{ scale: 1.1 }}
							transition={{ duration: 0.2, ease: [0.44, 0, 0.56, 1] }}
							className="border-soft bg-elevation-level1 inline-flex cursor-pointer items-center gap-2 rounded-full border py-1 pr-3 pl-1 text-xs shadow-2xs">
							<Badge color="primary" size="sm">
								New
							</Badge>
							<span className="text-fg-secondary">
								Ondrel 3.0 drafts your weekly update for you
							</span>
							<IconSlot
								slot="right"
								className="text-fg-tertiary size-3.5 shrink-0"
							/>
						</motion.div>

						<h1 className="heading-1 text-fg mt-5">
							{["The", "planning", "tool", "for", "teams", "that", "ship."].map(
								(word, idx, arr) => (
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
								)
							)}
						</h1>

						<p className="text-fg-secondary mt-4 max-w-xl text-base leading-relaxed">
							Requests, roadmaps and releases in one calm workspace. Everyone
							knows what&apos;s next, and nobody has to chase an update.
						</p>

						<div className="mt-6 flex flex-wrap items-center justify-center gap-3">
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
								color="primary"
								size="lg"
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

						<p className="text-fg-tertiary mt-3 text-xs">
							Free for teams up to 10 • No card needed
						</p>
					</div>

					{/* Hero Interactive Roadmap Showcase */}
					<div className="mt-10">
						<Card className="border-soft bg-primary-accent overflow-hidden border p-4 shadow-none sm:p-8">
							<motion.div
								initial={{ opacity: 1, scale: 0.96, y: 56 }}
								whileInView={{ opacity: 1, scale: 1, y: 0 }}
								viewport={{ once: true, amount: 0.15 }}
								transition={{
									type: "spring",
									stiffness: 500,
									damping: 60,
									mass: 1,
								}}>
								<Card className="border-soft bg-elevation-level1 overflow-hidden border p-0 shadow-md">
									<div className="border-soft bg-fill1 flex flex-wrap items-center justify-between gap-3 border-b px-4 py-2.5">
										<div className="flex items-center gap-2.5">
											<RadianLogo />
											<Badge color="neutral" variant="outline" size="sm">
												Q2 2026 Roadmap
											</Badge>
										</div>

										<div className="flex items-center gap-2">
											<InputWrapper size="sm" className="hidden w-48 sm:flex">
												<IconSlot
													slot="search"
													className="text-fg-tertiary size-4 shrink-0"
												/>
												<Input
													value={roadmapSearch}
													onChange={(e) => setRoadmapSearch(e.target.value)}
													placeholder="Filter initiatives..."
													aria-label="Filter roadmap initiatives"
												/>
											</InputWrapper>

											<DropdownMenu>
												<DropdownMenuTrigger asChild>
													<Button variant="outline" color="neutral" size="xs">
														<span>All Teams</span>
														<IconSlot slot="down" />
													</Button>
												</DropdownMenuTrigger>
												<DropdownMenuContent align="end">
													<DropdownMenuItem>All Teams</DropdownMenuItem>
													<DropdownMenuItem>Platform</DropdownMenuItem>
													<DropdownMenuItem>Core</DropdownMenuItem>
													<DropdownMenuItem>Security</DropdownMenuItem>
												</DropdownMenuContent>
											</DropdownMenu>

											<Tooltip>
												<TooltipTrigger asChild>
													<IconButton
														variant="outline"
														color="neutral"
														size="xs"
														aria-label="Share roadmap">
														<IconSlot slot="upload" />
													</IconButton>
												</TooltipTrigger>
												<TooltipContent withArrow>Share roadmap</TooltipContent>
											</Tooltip>
										</div>
									</div>

									<Tabs defaultValue="timeline">
										<div className="border-soft flex flex-wrap items-center justify-between gap-3 border-b px-4 py-2">
											<TabsList variant="default">
												<TabsTrigger value="timeline">Timeline</TabsTrigger>
												<TabsTrigger value="board">Board</TabsTrigger>
												<TabsTrigger value="list">List</TabsTrigger>
											</TabsList>
											<Badge color="success" size="sm">
												<BadgeDot className="bg-success" />
												Synced with GitHub
											</Badge>
										</div>

										<TabsContent value="timeline" className="mt-0 p-4">
											<div className="grid gap-4 lg:grid-cols-12">
												<div className="lg:col-span-8">
													<ScrollArea className="w-full">
														<div className="min-w-lg space-y-2.5">
															{filteredRoadmap.map((item) => {
																const isSelected =
																	item.id === activeRoadmapItem.id
																return (
																	<div
																		key={item.id}
																		role="button"
																		tabIndex={0}
																		onClick={() =>
																			setSelectedRoadmapId(item.id)
																		}
																		onKeyDown={(e) => {
																			if (e.key === "Enter" || e.key === " ") {
																				e.preventDefault()
																				setSelectedRoadmapId(item.id)
																			}
																		}}
																		className={cn(
																			"border-soft hover:bg-fill1 grid cursor-pointer grid-cols-12 items-center gap-3 rounded-lg border p-2.5 transition-colors",
																			isSelected && "bg-fill1"
																		)}>
																		<div className="col-span-5 flex items-center gap-2.5">
																			<Avatar size="xs" rounded="circle">
																				<AvatarImage
																					src={item.avatar}
																					alt={item.owner}
																				/>
																				<AvatarFallback>
																					{item.initials}
																				</AvatarFallback>
																			</Avatar>
																			<div className="min-w-0">
																				<p className="text-fg truncate text-xs font-medium">
																					{item.title}
																				</p>
																				<p className="text-fg-tertiary text-xs">
																					{item.id} • {item.team}
																				</p>
																			</div>
																		</div>

																		<div className="col-span-5">
																			<div className="bg-fill2 relative h-6 w-full rounded-md">
																				<div
																					style={{
																						left: item.offset,
																						width: item.span,
																					}}
																					className="bg-primary text-primary-fg absolute top-1 bottom-1 flex items-center justify-center rounded-sm px-2 text-xs font-medium">
																					<span className="truncate">
																						{item.progress}%
																					</span>
																				</div>
																			</div>
																		</div>

																		<div className="col-span-2 flex justify-end">
																			<Badge
																				size="sm"
																				color={
																					item.status === "Shipped"
																						? "success"
																						: item.status === "At Risk"
																							? "warning"
																							: "primary"
																				}>
																				{item.status}
																			</Badge>
																		</div>
																	</div>
																)
															})}
														</div>
														<ScrollBar orientation="horizontal" />
													</ScrollArea>
												</div>

												<Card className="border-soft bg-fill1 flex flex-col justify-between border p-4 shadow-none lg:col-span-4">
													<div>
														<div className="flex items-center justify-between">
															<Badge color="primary" size="sm">
																<IconSlot slot="sparkles" />
																Autopilot Forecast
															</Badge>
															<span className="text-fg-tertiary font-mono text-xs">
																{activeRoadmapItem.id}
															</span>
														</div>
														<h3 className="font-heading text-fg mt-3 text-sm font-semibold">
															{activeRoadmapItem.title}
														</h3>
														<p className="text-fg-secondary mt-1 text-xs">
															Window: {activeRoadmapItem.window}
														</p>
														<div className="mt-4 space-y-1.5">
															<div className="flex justify-between text-xs">
																<span className="text-fg-secondary">
																	Completion
																</span>
																<span className="text-fg font-medium">
																	{activeRoadmapItem.progress}%
																</span>
															</div>
															<Progress value={activeRoadmapItem.progress} />
														</div>
													</div>

													<div className="border-soft mt-4 flex items-center justify-between border-t pt-3">
														<span className="text-fg-tertiary text-xs">
															Owner: {activeRoadmapItem.owner}
														</span>
														<Button color="primary" size="xs">
															Open cycle
														</Button>
													</div>
												</Card>
											</div>
										</TabsContent>

										<TabsContent value="board" className="mt-0 p-4">
											<div className="grid gap-3 md:grid-cols-3">
												{CYCLE_CARDS.map((cycle) => (
													<Card
														key={cycle.name}
														className="border-soft bg-fill1 border p-4 shadow-none">
														<div className="flex items-center justify-between">
															<span className="text-fg text-xs font-semibold">
																{cycle.name}
															</span>
															<Badge
																size="sm"
																color={
																	cycle.status === "On Track"
																		? "success"
																		: cycle.status === "At Risk"
																			? "warning"
																			: "primary"
																}>
																{cycle.status}
															</Badge>
														</div>
														<Progress value={cycle.progress} className="mt-3" />
														<p className="text-fg-tertiary mt-2 text-xs">
															{cycle.issues}
														</p>
													</Card>
												))}
											</div>
										</TabsContent>

										<TabsContent value="list" className="mt-0">
											<ScrollArea className="w-full">
												<Table>
													<TableHeader>
														<TableRow>
															<TableHead>ID</TableHead>
															<TableHead>Initiative</TableHead>
															<TableHead>Team</TableHead>
															<TableHead>Status</TableHead>
															<TableHead className="text-right">
																Progress
															</TableHead>
														</TableRow>
													</TableHeader>
													<TableBody>
														{filteredRoadmap.map((item) => (
															<TableRow key={item.id}>
																<TableCell className="font-mono text-xs">
																	{item.id}
																</TableCell>
																<TableCell className="font-medium">
																	{item.title}
																</TableCell>
																<TableCell>{item.team}</TableCell>
																<TableCell>
																	<Badge
																		size="sm"
																		color={
																			item.status === "Shipped"
																				? "success"
																				: item.status === "At Risk"
																					? "warning"
																					: "primary"
																		}>
																		{item.status}
																	</Badge>
																</TableCell>
																<TableCell className="text-right font-mono text-xs">
																	{item.progress}%
																</TableCell>
															</TableRow>
														))}
													</TableBody>
												</Table>
												<ScrollBar orientation="horizontal" />
											</ScrollArea>
										</TabsContent>
									</Tabs>
								</Card>
							</motion.div>
						</Card>
					</div>

					{/* Brand Strip */}
					<div className="mt-14 flex flex-col items-center gap-5">
						<p className="text-fg-tertiary text-xs font-medium tracking-wider uppercase">
							Trusted by product teams at
						</p>
						<div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12">
							{BRAND_LOGOS.map((brand) => (
								<div key={brand.name} className="h-5 opacity-75">
									<img
										src={brand.light}
										alt={brand.name}
										className="h-5 w-auto dark:hidden"
									/>
									<img
										src={brand.dark}
										alt={brand.name}
										className="hidden h-5 w-auto dark:block"
									/>
								</div>
							))}
						</div>
					</div>
				</section>

				<Divider />

				{/* Workflow Section (Sticky Sidebar + 4 Feature Blocks) */}
				<section
					id="workflow"
					className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
					<Badge color="primary" variant="soft" size="sm">
						THE WORKFLOW
					</Badge>
					<h2 className="heading-2 text-fg mt-3 max-w-4xl">
						One workspace for the whole plan. Bugs get sorted, roadmaps take
						shape and releases go out. No status meetings.
					</h2>

					<div className="mt-12 grid gap-10 lg:grid-cols-12">
						{/* Left Sticky Column */}
						<div className="lg:col-span-4">
							<div className="lg:sticky lg:top-24">
								<p className="font-heading text-fg text-base font-semibold">
									Built for speed
								</p>
								<p className="text-fg-secondary mt-2 text-sm leading-relaxed">
									Every step from incoming triage to customer release stays
									linked to live pull requests and sprint capacity.
								</p>
								<div className="mt-5 flex flex-col gap-2.5 text-xs">
									{[
										"01. Triage incoming requests",
										"02. Plan cycles across squads",
										"03. Track velocity & scope",
										"04. Publish release notes",
									].map((step) => (
										<span key={step} className="text-fg-secondary font-medium">
											{step}
										</span>
									))}
								</div>
							</div>
						</div>

						{/* Right Stacked 4 Feature Blocks */}
						<div className="flex flex-col gap-12 lg:col-span-8">
							{/* Block 1: Triage */}
							<div className="flex flex-col gap-4">
								<div>
									<h3 className="heading-4 text-fg">
										Every incoming request lands in one triage queue.
									</h3>
									<p className="text-fg-secondary mt-1.5 text-sm">
										Route bug reports, customer feedback, and Slack threads into
										cycles without losing context.
									</p>
								</div>
								<Card className="border-soft bg-fill1 border p-4 shadow-none">
									<Card className="border-soft bg-elevation-level1 overflow-hidden border p-0 shadow-xs">
										<Table>
											<TableHeader>
												<TableRow>
													<TableHead>ID</TableHead>
													<TableHead>Issue</TableHead>
													<TableHead>Source</TableHead>
													<TableHead className="text-right">Priority</TableHead>
												</TableRow>
											</TableHeader>
											<TableBody>
												{TRIAGE_ITEMS.map((item) => (
													<TableRow key={item.id}>
														<TableCell className="font-mono text-xs">
															{item.id}
														</TableCell>
														<TableCell className="font-medium">
															{item.title}
														</TableCell>
														<TableCell>
															<Badge
																color="neutral"
																variant="outline"
																size="sm">
																{item.source}
															</Badge>
														</TableCell>
														<TableCell className="text-right">
															<Badge
																size="sm"
																color={
																	item.priority === "Urgent"
																		? "error"
																		: item.priority === "High"
																			? "warning"
																			: "neutral"
																}>
																{item.priority}
															</Badge>
														</TableCell>
													</TableRow>
												))}
											</TableBody>
										</Table>
									</Card>
								</Card>
							</div>

							{/* Block 2: Sprint Cycles */}
							<div className="flex flex-col gap-4">
								<div>
									<h3 className="heading-4 text-fg">
										Plan sprints across teams without spreadsheets or guesswork.
									</h3>
									<p className="text-fg-secondary mt-1.5 text-sm">
										Balance workload across squads and spot overloaded cycles at
										a glance.
									</p>
								</div>
								<Card className="border-soft bg-fill1 border p-4 shadow-none">
									<div className="grid gap-3 sm:grid-cols-3">
										{CYCLE_CARDS.map((cycle) => (
											<Card
												key={cycle.name}
												className="border-soft bg-elevation-level1 border p-4 shadow-xs">
												<Badge
													size="sm"
													color={
														cycle.status === "On Track"
															? "success"
															: cycle.status === "At Risk"
																? "warning"
																: "primary"
													}>
													{cycle.status}
												</Badge>
												<p className="font-heading text-fg mt-2.5 text-sm font-semibold">
													{cycle.name}
												</p>
												<p className="text-fg-tertiary text-xs">
													{cycle.dates}
												</p>
												<Progress value={cycle.progress} className="mt-3" />
												<p className="text-fg-secondary mt-2 text-xs">
													{cycle.issues}
												</p>
											</Card>
										))}
									</div>
								</Card>
							</div>

							{/* Block 3: Velocity Chart */}
							<div className="flex flex-col gap-4">
								<div>
									<h3 className="heading-4 text-fg">
										Track velocity and scope creep before a deadline slips.
									</h3>
									<p className="text-fg-secondary mt-1.5 text-sm">
										Compare planned vs. shipped points across every cycle with
										live burn-up trends.
									</p>
								</div>
								<Card className="border-soft bg-fill1 border p-4 shadow-none">
									<div className="grid gap-4 md:grid-cols-12">
										<Card className="border-soft bg-elevation-level1 border p-4 shadow-xs md:col-span-8">
											<ChartContainer
												config={VELOCITY_CONFIG}
												className="h-48 w-full">
												<AreaChart
													data={VELOCITY_DATA}
													margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
													<CartesianGrid
														vertical={false}
														strokeDasharray="3 3"
													/>
													<XAxis
														dataKey="week"
														tickLine={false}
														axisLine={false}
													/>
													<YAxis tickLine={false} axisLine={false} width={30} />
													<ChartTooltip content={<ChartTooltipContent />} />
													<Area
														type="monotone"
														dataKey="planned"
														stroke="var(--color-planned)"
														fill="var(--color-planned)"
														fillOpacity={0.1}
														strokeWidth={2}
													/>
													<Area
														type="monotone"
														dataKey="shipped"
														stroke="var(--color-shipped)"
														fill="var(--color-shipped)"
														fillOpacity={0.18}
														strokeWidth={2}
													/>
												</AreaChart>
											</ChartContainer>
										</Card>

										<Card className="border-soft bg-elevation-level1 flex flex-col justify-between border p-4 shadow-xs md:col-span-4">
											<div>
												<span className="text-fg-tertiary text-xs uppercase">
													Cycle Completion
												</span>
												<p className="heading-2 text-fg mt-1">87%</p>
											</div>
											<div>
												<Progress value={87} />
												<p className="text-fg-secondary mt-2 text-xs">
													Ahead of 5-week target
												</p>
											</div>
										</Card>
									</div>
								</Card>
							</div>

							{/* Block 4: Release Notes */}
							<div className="flex flex-col gap-4">
								<div>
									<h3 className="heading-4 text-fg">
										Release notes write themselves the moment a cycle ships.
									</h3>
									<p className="text-fg-secondary mt-1.5 text-sm">
										Turn completed milestones into clean changelogs ready for
										customers and stakeholders.
									</p>
								</div>
								<Card className="border-soft bg-primary-accent border p-5 shadow-none">
									<Card className="border-soft bg-elevation-level1 border p-4 shadow-sm">
										<div className="flex flex-wrap items-center justify-between gap-2">
											<Badge color="success" size="sm">
												Release v2.4 Ready
											</Badge>
											<Button color="primary" size="xs">
												Publish changelog
											</Button>
										</div>
										<p className="font-heading text-fg mt-3 text-sm font-semibold">
											Q2 Platform &amp; Sync Engine
										</p>
										<p className="text-fg-secondary mt-1 text-xs leading-relaxed">
											14 pull requests merged • WebSocket latency reduced by 42%
											• Webhook replay inspector now live.
										</p>
									</Card>
								</Card>
							</div>
						</div>
					</div>
				</section>

				<Divider />

				{/* 4-Column Metrics Strip */}
				<section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
					<div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
						{METRICS.map((metric) => (
							<div key={metric.label}>
								<p className="heading-2 text-fg tabular-nums">{metric.value}</p>
								<p className="text-fg-secondary mt-1 text-sm">{metric.label}</p>
							</div>
						))}
					</div>
				</section>

				<Divider />

				{/* Stay in Sync Section */}
				<section id="sync" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
					<div className="grid gap-10 lg:grid-cols-12 lg:items-center">
						<div className="flex flex-col gap-4 lg:col-span-6">
							<Badge color="primary" variant="soft" size="sm" className="w-fit">
								STAY IN SYNC
							</Badge>
							<h2 className="heading-2 text-fg">
								Work flows where your team already is.
							</h2>
							<p className="text-fg-secondary text-sm leading-relaxed">
								Keep engineering, design, and leadership aligned with real-time
								digests and automatic PR status sync.
							</p>
							<div className="mt-2 flex flex-col gap-3">
								{[
									"Bi-directional GitHub & Linear sync",
									"Instant Slack cycle digests",
									"Zero manual status updates",
								].map((item) => (
									<div key={item} className="flex items-center gap-2.5 text-sm">
										<IconSlot
											slot="check"
											className="text-success size-4 shrink-0"
										/>
										<span className="text-fg">{item}</span>
									</div>
								))}
							</div>
						</div>

						<Card className="border-soft bg-primary-accent border p-6 shadow-none lg:col-span-6">
							<Card className="border-soft bg-elevation-level1 border p-4 shadow-md">
								<div className="flex items-start gap-3">
									<Avatar size="sm" rounded="circle">
										<AvatarImage
											src="https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@v1.0.2/packages/uncompressed-avatars/src/1.png"
											alt="Maya Lin"
										/>
										<AvatarFallback>ML</AvatarFallback>
									</Avatar>
									<div className="flex-1">
										<div className="flex items-center justify-between gap-2">
											<span className="text-fg text-xs font-semibold">
												Ondrel Bot • #product-shipping
											</span>
											<span className="text-fg-tertiary text-xs">Just now</span>
										</div>
										<p className="text-fg-secondary mt-1.5 text-xs leading-relaxed">
											PR #814 merged by @maya →{" "}
											<strong className="text-fg">OND-142 API v3</strong> moved
											to 72% complete.
										</p>
										<div className="mt-3 flex items-center gap-2">
											<Button color="primary" size="xs">
												View cycle
											</Button>
											<Button variant="outline" color="neutral" size="xs">
												Dismiss
											</Button>
										</div>
									</div>
								</div>
							</Card>
						</Card>
					</div>
				</section>

				<Divider />

				{/* Customer Stories */}
				<section id="stories" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
					<Badge color="neutral" variant="outline" size="sm">
						CUSTOMER STORIES
					</Badge>
					<h2 className="heading-2 text-fg mt-3 max-w-3xl">
						Teams that stopped chasing updates. Here is what changed for them.
					</h2>

					<div className="mt-8 grid gap-5 md:grid-cols-3">
						{CASE_STUDIES.map((story) => (
							<Card
								key={story.company}
								className="border-soft bg-elevation-level1 flex flex-col justify-between border shadow-none">
								<CardHeader>
									<div className="bg-fill2 mb-2 h-36 w-full rounded-lg" />
									<Badge
										color="neutral"
										variant="outline"
										size="sm"
										className="w-fit">
										{story.company}
									</Badge>
									<CardTitle className="mt-2">{story.title}</CardTitle>
								</CardHeader>
								<CardFooter className="border-soft flex items-center justify-between border-t pt-4">
									<div className="flex items-center gap-2.5">
										<Avatar size="xs" rounded="circle">
											<AvatarImage src={story.avatar} alt={story.author} />
											<AvatarFallback>ON</AvatarFallback>
										</Avatar>
										<span className="text-fg-secondary text-xs">
											{story.author}
										</span>
									</div>
									<a
										href="#stories"
										className="text-primary text-xs font-medium">
										Read →
									</a>
								</CardFooter>
							</Card>
						))}
					</div>
				</section>

				<Divider />

				{/* Centered Pull Quote */}
				<section className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6">
					<Badge color="neutral" variant="outline" size="sm">
						WHY ONDREL
					</Badge>
					<h2 className="heading-2 text-fg mt-4">
						“We used to spend Monday agreeing on what was due. Now the roadmap
						is true, and Monday is for building.”
					</h2>
					<p className="text-fg-secondary mt-4 text-sm">
						Elena Vance — VP of Product, Northstar
					</p>
				</section>

				<Divider />

				{/* 4-Column Pricing Section */}
				<section id="pricing" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
					<div className="flex flex-wrap items-end justify-between gap-4">
						<div>
							<Badge color="primary" variant="soft" size="sm">
								PRICING
							</Badge>
							<h2 className="heading-2 text-fg mt-3 max-w-2xl">
								Free for small teams. Simple per member pricing when you grow.
							</h2>
						</div>
						<Tabs
							value={billingCycle}
							onValueChange={(v) => setBillingCycle(v as "monthly" | "annual")}>
							<TabsList variant="default">
								<TabsTrigger value="monthly">Monthly</TabsTrigger>
								<TabsTrigger value="annual">Annual (Save 17%)</TabsTrigger>
							</TabsList>
						</Tabs>
					</div>

					<div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
						{PRICING_TIERS.map((tier) => (
							<Card
								key={tier.name}
								className={cn(
									"bg-elevation-level1 flex flex-col justify-between border shadow-none",
									tier.popular ? "border-primary-border" : "border-soft"
								)}>
								<CardHeader>
									<div className="flex items-center justify-between">
										<CardTitle>{tier.name}</CardTitle>
										{tier.popular && (
											<Badge color="primary" size="sm">
												Popular
											</Badge>
										)}
									</div>
									<div className="mt-2 flex items-baseline gap-1">
										<span className="heading-2 text-fg">
											{billingCycle === "annual" ? tier.annual : tier.monthly}
										</span>
										{tier.monthly !== "Custom" && (
											<span className="text-fg-tertiary text-xs">/ member</span>
										)}
									</div>
									<CardDescription className="mt-1">
										{tier.description}
									</CardDescription>
								</CardHeader>

								<CardContent className="flex flex-col gap-2.5">
									<Button
										color={tier.popular ? "primary" : "neutral"}
										variant={tier.popular ? "strong" : "outline"}
										className="w-full">
										{tier.cta}
									</Button>
									<div className="mt-2 flex flex-col gap-2">
										{tier.features.map((feat) => (
											<div
												key={feat}
												className="flex items-center gap-2 text-xs">
												<IconSlot
													slot="check"
													className="text-success size-3.5 shrink-0"
												/>
												<span className="text-fg-secondary">{feat}</span>
											</div>
										))}
									</div>
								</CardContent>
							</Card>
						))}
					</div>
				</section>

				<Divider />

				{/* FAQ Section */}
				<section id="faq" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
					<div className="grid gap-8 lg:grid-cols-12">
						<div className="lg:col-span-5">
							<Badge color="neutral" variant="outline" size="sm">
								FAQ
							</Badge>
							<h2 className="heading-2 text-fg mt-3">
								Answers before you ask.
							</h2>
							<p className="text-fg-secondary mt-3 text-sm">
								Everything you need to know about migrating, pricing, and
								security.
							</p>
							<Button variant="outline" color="neutral" className="mt-5">
								Contact support
							</Button>
						</div>

						<div className="lg:col-span-7">
							<Accordion type="single" collapsible defaultValue="import">
								{FAQ_ITEMS.map((item) => (
									<AccordionItem key={item.value} value={item.value}>
										<AccordionTrigger>{item.question}</AccordionTrigger>
										<AccordionContent>{item.answer}</AccordionContent>
									</AccordionItem>
								))}
							</Accordion>
						</div>
					</div>
				</section>

				<Divider />

				{/* Changelog List */}
				<section
					id="changelog"
					className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
					<Badge color="primary" variant="soft" size="sm">
						CHANGELOG
					</Badge>
					<h2 className="heading-2 text-fg mt-3">
						Shipped this month. A new release every week.
					</h2>

					<div className="divide-soft mt-8 divide-y">
						{CHANGELOG_RELEASES.map((release) => (
							<div
								key={release.badge}
								className="grid items-center gap-6 py-6 md:grid-cols-12">
								<span className="text-fg-tertiary text-xs md:col-span-3">
									{release.date}
								</span>
								<div className="md:col-span-6">
									<div className="flex items-center gap-2">
										<Badge color="primary" variant="soft" size="sm">
											{release.badge}
										</Badge>
										<h3 className="font-heading text-fg text-base font-semibold">
											{release.title}
										</h3>
									</div>
									<p className="text-fg-secondary mt-1.5 text-sm">
										{release.description}
									</p>
								</div>
								<div className="md:col-span-3">
									<div className="bg-fill2 h-24 w-full rounded-lg" />
								</div>
							</div>
						))}
					</div>
				</section>

				{/* Bottom CTA Banner */}
				<section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
					<Card className="border-soft bg-primary-accent border px-6 py-14 text-center shadow-none sm:px-12">
						<h2 className="heading-1 text-fg">Plan less. Ship more.</h2>
						<p className="text-fg-secondary mx-auto mt-3 max-w-lg text-base">
							Start your workspace in under two minutes and ship your next cycle
							with clarity.
						</p>
						<div className="mt-6 flex flex-wrap items-center justify-center gap-3">
							<Button variant="outline" color="neutral" size="lg">
								View demo
							</Button>
							<Button color="primary" size="lg">
								Start free
							</Button>
						</div>
					</Card>
				</section>
			</main>

			{/* Footer */}
			<footer className="border-soft bg-fill1 border-t">
				<div className="mx-auto max-w-7xl px-4 pt-12 pb-8 sm:px-6">
					<div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
						<div className="lg:col-span-2">
							<RadianLogo />
							<p className="text-fg-secondary mt-3 max-w-xs text-sm">
								The planning tool for product and engineering teams that ship.
							</p>
						</div>

						<div className="flex flex-col gap-2 text-sm">
							<span className="font-heading text-fg font-semibold">
								Product
							</span>
							<a href="#workflow" className="text-fg-secondary hover:text-fg">
								Roadmaps
							</a>
							<a href="#workflow" className="text-fg-secondary hover:text-fg">
								Cycles
							</a>
							<a href="#changelog" className="text-fg-secondary hover:text-fg">
								Changelog
							</a>
						</div>

						<div className="flex flex-col gap-2 text-sm">
							<span className="font-heading text-fg font-semibold">
								Company
							</span>
							<a href="#stories" className="text-fg-secondary hover:text-fg">
								Customers
							</a>
							<a href="#pricing" className="text-fg-secondary hover:text-fg">
								Pricing
							</a>
							<a href="#faq" className="text-fg-secondary hover:text-fg">
								Security
							</a>
						</div>

						<div className="flex flex-col gap-2 text-sm">
							<span className="font-heading text-fg font-semibold">
								Resources
							</span>
							<a href="#faq" className="text-fg-secondary hover:text-fg">
								FAQ
							</a>
							<a href="#sync" className="text-fg-secondary hover:text-fg">
								Integrations
							</a>
							<a href="#top" className="text-fg-secondary hover:text-fg">
								Documentation
							</a>
						</div>
					</div>

					<div className="mt-10 select-none">
						<p className="font-heading text-fg-tertiary text-center text-6xl font-semibold tracking-tight opacity-20 sm:text-8xl">
							Ondrel
						</p>
					</div>

					<Divider className="my-6" />

					<div className="text-fg-tertiary flex flex-wrap items-center justify-between gap-4 text-xs">
						<span>© 2026 Ondrel. Built with RadianUI.</span>
						<span>Free for teams up to 5 • SOC 2 Type II</span>
					</div>
				</div>
			</footer>
		</div>
	)
}
