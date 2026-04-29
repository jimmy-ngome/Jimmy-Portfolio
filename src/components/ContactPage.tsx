import { useState } from 'react';
import { ContactCard } from "@/components/ui/contact-card";
import { MailIcon } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Dropdown } from '@/components/ui/dropdown-01';

export default function ContactPage() {
	const [isVideoOrder, setIsVideoOrder] = useState(false);
	const [priceRange, setPriceRange] = useState<string>('');
	const [videoFormat, setVideoFormat] = useState<string>('');
	const [duration, setDuration] = useState<string>('');
	const [missionType, setMissionType] = useState<string>('');

	const priceOptions = [
		{ id: '100-200', label: '100€ - 200€' },
		{ id: '200-500', label: '200€ - 500€' },
		{ id: '500-1000', label: '500€ - 1000€' },
		{ id: '1000+', label: '+1000€' },
	];

	const formatOptions = [
		{ id: 'court', label: 'Format court' },
		{ id: 'long', label: 'Format long' },
	];

	const durationOptions = [
		{ id: 'court', label: 'Court terme' },
		{ id: 'long', label: 'Long terme' },
	];

	const missionOptions = [
		{ id: 'derush', label: 'Derush' },
		{ id: 'motion-design', label: 'Motion design' },
	];

	const getSelectedLabel = (options: typeof priceOptions, selectedId: string) => {
		return options.find(opt => opt.id === selectedId)?.label || '';
	};

	return (
		<div className="relative flex size-full min-h-full w-full items-center justify-center p-4">
			<div className="mx-auto max-w-5xl w-full">
				<ContactCard
					title="Me contacter"
					description={
						<div className="space-y-4">
							<p>Si vous avez des questions concernant mes services ou besoin d'aide, veuillez remplir le formulaire ici. Je fais de mon mieux pour répondre dans un délai d'un jour ouvrable.</p>
							<div className="pt-4">
								<Button
									type="button"
									variant={isVideoOrder ? "default" : "outline"}
									onClick={() => setIsVideoOrder(!isVideoOrder)}
									className="w-full"
								>
									Commande montage vidéo
								</Button>
							</div>
							{isVideoOrder && (
								<div className="space-y-4 pt-4 border-t border-[#1a1a1a]">
									<div className="flex flex-col gap-2">
										<Label>Prix</Label>
										<Dropdown
											options={priceOptions}
											selected={getSelectedLabel(priceOptions, priceRange)}
											placeholder="Sélectionner un prix"
											onSelect={(option) => setPriceRange(option.id as string)}
										/>
									</div>
									<div className="flex flex-col gap-2">
										<Label>Format de la vidéo</Label>
										<Dropdown
											options={formatOptions}
											selected={getSelectedLabel(formatOptions, videoFormat)}
											placeholder="Sélectionner un format"
											onSelect={(option) => setVideoFormat(option.id as string)}
										/>
									</div>
									<div className="flex flex-col gap-2">
										<Label>Durée</Label>
										<Dropdown
											options={durationOptions}
											selected={getSelectedLabel(durationOptions, duration)}
											placeholder="Sélectionner une durée"
											onSelect={(option) => setDuration(option.id as string)}
										/>
									</div>
									<div className="flex flex-col gap-2">
										<Label>Type de mission</Label>
										<Dropdown
											options={missionOptions}
											selected={getSelectedLabel(missionOptions, missionType)}
											placeholder="Sélectionner un type"
											onSelect={(option) => setMissionType(option.id as string)}
										/>
									</div>
								</div>
							)}
						</div>
					}
					className="border-[#1a1a1a] bg-[#0a0a0a] text-white"
					contactInfo={[
						{
							icon: MailIcon,
							label: 'Email',
							value: 'jimmy.ngome-ongono@epita.fr',
						}
					]}
				>
					<form action="" className="w-full space-y-4">
						<div className="flex flex-col gap-2">
							<Label>Nom</Label>
							<Input type="text" />
						</div>
						<div className="flex flex-col gap-2">
							<Label>Email</Label>
							<Input type="email" />
						</div>
						<div className="flex flex-col gap-2">
							<Label>Téléphone</Label>
							<Input type="tel" />
						</div>
						<div className="flex flex-col gap-2">
							<Label>Message</Label>
							<Textarea />
						</div>
						<Button className="w-full" type="button">
							Envoyer
						</Button>
					</form>
				</ContactCard>
			</div>
		</div>
	);
}
