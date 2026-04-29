import React from 'react';
import { cn } from '@/lib/utils';
import {
	LucideIcon,
	PlusIcon,
} from 'lucide-react';

type ContactInfoProps = React.ComponentProps<'div'> & {
	icon: LucideIcon;
	label: string;
	value: string;
};

type ContactCardProps = React.ComponentProps<'div'> & {
	// Content props
	title?: string;
	description?: string | React.ReactNode;
	contactInfo?: ContactInfoProps[];
	formSectionClassName?: string;
};

export function ContactCard({
	title = 'Me contacter',
	description = 'Si vous avez des questions concernant mes services ou besoin d\'aide, veuillez remplir le formulaire ici. Je fais de mon mieux pour répondre dans un délai d\'un jour ouvrable.',
	contactInfo,
	className,
	formSectionClassName,
	children,
	...props
}: ContactCardProps) {
	return (
		<div
			className={cn(
				'bg-card border relative grid h-full w-full shadow md:grid-cols-2 lg:grid-cols-3',
				className,
			)}
			{...props}
		>
			<PlusIcon className="absolute -top-3 -left-3 h-6 w-6" />
			<PlusIcon className="absolute -top-3 -right-3 h-6 w-6" />
			<PlusIcon className="absolute -bottom-3 -left-3 h-6 w-6" />
			<PlusIcon className="absolute -right-3 -bottom-3 h-6 w-6" />
			<div className="flex flex-col justify-between lg:col-span-2">
				<div className="relative h-full flex flex-col justify-between px-4 py-8 md:p-8">
					<div className="space-y-4">
						<h1 className="text-3xl font-bold md:text-4xl lg:text-5xl">
							{title}
						</h1>
						{typeof description === 'string' ? (
							<p className="text-muted-foreground max-w-xl text-sm md:text-base lg:text-lg">
								{description}
							</p>
						) : (
							<div className="text-muted-foreground max-w-xl text-sm md:text-base lg:text-lg">
								{description}
							</div>
						)}
					</div>
					<div className="grid gap-4 md:grid md:grid-cols-2 lg:grid-cols-3 mt-auto">
						{contactInfo?.map((info, index) => (
							<ContactInfo key={index} {...info} />
						))}
					</div>
				</div>
			</div>
			<div
				className={cn(
					'bg-muted/40 flex h-full w-full items-center border-t p-5 md:col-span-1 md:border-t-0 md:border-l',
					formSectionClassName,
				)}
			>
				{children}
			</div>
		</div>
	);
}

function ContactInfo({
	icon: Icon,
	label,
	value,
	className,
	...props
}: ContactInfoProps) {
	return (
		<div className={cn('flex items-center gap-3 py-3', className)} {...props}>
			<div className="bg-muted/40 rounded-lg p-3">
				<Icon className="h-5 w-5" />
			</div>
			<div>
				<p className="font-medium">{label}</p>
				<p className="text-muted-foreground text-xs">{value}</p>
			</div>
		</div>
	);
}

