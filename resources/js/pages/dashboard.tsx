import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import {
    ExternalLink,
    Headphones,
    Images,
    MessageCircle,
    Pencil,
    Plus,
    Search,
    Sliders,
    Trash2,
    Users,
} from 'lucide-react';
import { type FormEvent, useMemo, useState } from 'react';
import { toast } from 'sonner';
import InputError from '@/components/input-error';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { dashboard } from '@/routes';
import type {
    PortfolioItem,
    ServiceTone,
    SiteContact,
    SiteService,
} from '@/types/gitakarsa';

type AdminService = SiteService & {
    id: number;
    created_at?: string;
    updated_at?: string;
};

type DashboardStats = {
    servicesCount: number;
    portfolioCount: number;
    usersCount: number;
    verifiedUsersCount: number;
    activeChannelsCount: number;
};

type DashboardProps = {
    services: AdminService[];
    portfolio: PortfolioItem[];
    stats: DashboardStats;
};

const toneLabels: Record<ServiceTone, string> = {
    amber: 'Amber',
    gold: 'Gold',
    copper: 'Copper',
    stage: 'Stage',
    graphite: 'Graphite',
};

const toneOptions: ServiceTone[] = [
    'amber',
    'gold',
    'copper',
    'stage',
    'graphite',
];

export default function Dashboard({
    services,
    portfolio,
    stats,
}: DashboardProps) {
    const { contact } = usePage<{ contact: SiteContact }>().props;
    const [search, setSearch] = useState('');
    const [formOpen, setFormOpen] = useState(false);
    const [editing, setEditing] = useState<AdminService | null>(null);
    const [deleting, setDeleting] = useState<AdminService | null>(null);
    const [pointsText, setPointsText] = useState('');

    const form = useForm<{
        name: string;
        slug: string;
        short: string;
        description: string;
        tone: ServiceTone;
        points: string[];
    }>({
        name: '',
        slug: '',
        short: '',
        description: '',
        tone: 'amber',
        points: [],
    });

    const filteredServices = useMemo(() => {
        const q = search.trim().toLowerCase();
        if (!q) {
            return services;
        }
        return services.filter(
            (service) =>
                service.name.toLowerCase().includes(q) ||
                service.slug.toLowerCase().includes(q) ||
                service.short.toLowerCase().includes(q),
        );
    }, [search, services]);

    const portfolioByCategory = useMemo(() => {
        const counts = new Map<string, number>();
        for (const item of portfolio) {
            counts.set(
                item.categoryLabel,
                (counts.get(item.categoryLabel) ?? 0) + 1,
            );
        }
        return Array.from(counts.entries());
    }, [portfolio]);

    const openCreateDialog = () => {
        setEditing(null);
        form.reset();
        form.clearErrors();
        setPointsText('');
        setFormOpen(true);
    };

    const openEditDialog = (service: AdminService) => {
        setEditing(service);
        form.clearErrors();
        form.setData({
            name: service.name,
            slug: service.slug,
            short: service.short,
            description: service.description ?? '',
            tone: service.tone,
            points: service.points ?? [],
        });
        setPointsText((service.points ?? []).join('\n'));
        setFormOpen(true);
    };

    const handleSubmit = (event: FormEvent) => {
        event.preventDefault();

        const parsedPoints = pointsText
            .split('\n')
            .map((line) => line.trim())
            .filter(Boolean);

        form.transform((data) => ({
            ...data,
            points: parsedPoints,
        }));

        if (editing) {
            form.put(`/dashboard/services/${editing.id}`, {
                preserveScroll: true,
                onSuccess: () => {
                    toast.success(`Layanan "${form.data.name}" diperbarui.`);
                    setFormOpen(false);
                },
                onError: () => {
                    toast.error('Periksa kembali isian layanan.');
                },
            });
            return;
        }

        form.post('/dashboard/services', {
            preserveScroll: true,
            onSuccess: () => {
                toast.success(`Layanan "${form.data.name}" ditambahkan.`);
                setFormOpen(false);
                form.reset();
                setPointsText('');
            },
            onError: () => {
                toast.error('Gagal menyimpan layanan baru.');
            },
        });
    };

    const confirmDelete = () => {
        if (!deleting) {
            return;
        }

        const targetName = deleting.name;
        router.delete(`/dashboard/services/${deleting.id}`, {
            preserveScroll: true,
            onSuccess: () => {
                toast.success(`Layanan "${targetName}" dihapus.`);
                setDeleting(null);
            },
            onError: () => {
                toast.error('Gagal menghapus layanan.');
            },
        });
    };

    const contactChannels = [
        { label: 'WhatsApp', value: contact.whatsapp },
        { label: 'Email', value: contact.email },
        { label: 'Instagram', value: contact.socials?.instagram ?? null },
        { label: 'Facebook', value: contact.socials?.facebook ?? null },
        { label: 'TikTok', value: contact.socials?.tiktok ?? null },
        { label: 'YouTube', value: contact.socials?.youtube ?? null },
    ];

    return (
        <>
            <Head title="Dashboard Admin" />

            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto p-4 md:p-6">
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Gitakarsa Admin Dashboard
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Kelola katalog layanan di database dan pantau
                            kesiapan profil publik Gitakarsa.
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                        <Button variant="outline" asChild>
                            <Link href="/">
                                <ExternalLink className="size-4" />
                                <span>Lihat Web Publik</span>
                            </Link>
                        </Button>
                        <Button onClick={openCreateDialog}>
                            <Plus className="size-4" />
                            <span>Tambah Layanan</span>
                        </Button>
                    </div>
                </div>

                {/* KPI Summary Cards */}
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardDescription>Total Layanan</CardDescription>
                            <Sliders className="size-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold tabular-nums">
                                {stats.servicesCount}
                            </div>
                            <p className="mt-1 text-xs text-muted-foreground">
                                Tersimpan di tabel database `services`
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardDescription>
                                Portfolio Showcase
                            </CardDescription>
                            <Images className="size-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold tabular-nums">
                                {stats.portfolioCount}
                            </div>
                            <p className="mt-1 text-xs text-muted-foreground">
                                {portfolioByCategory.length} kategori acara
                                aktif
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardDescription>Pengguna Admin</CardDescription>
                            <Users className="size-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold tabular-nums">
                                {stats.usersCount}
                            </div>
                            <p className="mt-1 text-xs text-muted-foreground">
                                {stats.verifiedUsersCount} akun terverifikasi
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardDescription>Saluran Kontak</CardDescription>
                            <MessageCircle className="size-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold tabular-nums">
                                {stats.activeChannelsCount} / 6
                            </div>
                            <p className="mt-1 text-xs text-muted-foreground">
                                Dikonfigurasi melalui variabel `.env`
                            </p>
                        </CardContent>
                    </Card>
                </div>

                {/* Services CRUD Table */}
                <Card>
                    <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <CardTitle className="flex items-center gap-2">
                                <Headphones className="size-4 text-amber-500" />
                                <span>Manajemen Layanan Gitakarsa</span>
                            </CardTitle>
                            <CardDescription>
                                Tambah, ubah, atau hapus layanan yang tersimpan
                                di database PostgreSQL/SQLite.
                            </CardDescription>
                        </div>
                        <div className="relative w-full sm:w-64">
                            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Cari nama atau slug..."
                                className="pl-9"
                            />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto rounded-lg border">
                            <table className="w-full min-w-[680px] text-left text-sm">
                                <thead className="border-b bg-muted/40 text-xs text-muted-foreground uppercase">
                                    <tr>
                                        <th className="px-4 py-3 font-medium">
                                            Layanan
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            Tone
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            Ringkasan
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            Poin
                                        </th>
                                        <th className="px-4 py-3 text-right font-medium">
                                            Aksi
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y">
                                    {filteredServices.length === 0 ? (
                                        <tr>
                                            <td
                                                colSpan={5}
                                                className="px-4 py-10 text-center text-sm text-muted-foreground"
                                            >
                                                Belum ada layanan yang cocok
                                                dengan pencarian Anda.
                                            </td>
                                        </tr>
                                    ) : (
                                        filteredServices.map((service) => (
                                            <tr
                                                key={service.id}
                                                className="hover:bg-muted/30"
                                            >
                                                <td className="px-4 py-3 align-top">
                                                    <div className="font-semibold">
                                                        {service.name}
                                                    </div>
                                                    <div className="font-mono text-xs text-muted-foreground">
                                                        /{service.slug}
                                                    </div>
                                                </td>
                                                <td className="px-4 py-3 align-top">
                                                    <Badge variant="secondary">
                                                        {toneLabels[
                                                            service.tone
                                                        ] ?? service.tone}
                                                    </Badge>
                                                </td>
                                                <td className="max-w-md px-4 py-3 align-top text-muted-foreground">
                                                    <p className="line-clamp-2">
                                                        {service.short}
                                                    </p>
                                                </td>
                                                <td className="px-4 py-3 align-top tabular-nums">
                                                    {service.points?.length ??
                                                        0}{' '}
                                                    poin
                                                </td>
                                                <td className="px-4 py-3 text-right align-top">
                                                    <div className="inline-flex items-center gap-1">
                                                        <Button
                                                            type="button"
                                                            size="sm"
                                                            variant="ghost"
                                                            aria-label={`Edit ${service.name}`}
                                                            onClick={() =>
                                                                openEditDialog(
                                                                    service,
                                                                )
                                                            }
                                                        >
                                                            <Pencil className="size-4" />
                                                        </Button>
                                                        <Button
                                                            type="button"
                                                            size="sm"
                                                            variant="ghost"
                                                            aria-label={`Hapus ${service.name}`}
                                                            onClick={() =>
                                                                setDeleting(
                                                                    service,
                                                                )
                                                            }
                                                        >
                                                            <Trash2 className="size-4 text-destructive" />
                                                        </Button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>

                {/* Bottom Two-Column Overview: Portfolio & Contact Status */}
                <div className="grid gap-4 lg:grid-cols-2">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <div>
                                <CardTitle>Ringkasan Portfolio</CardTitle>
                                <CardDescription>
                                    Distribusi dokumentasi acara per kategori
                                </CardDescription>
                            </div>
                            <Button variant="outline" size="sm" asChild>
                                <Link href="/portfolio">Buka Galeri</Link>
                            </Button>
                        </CardHeader>
                        <CardContent className="space-y-2.5">
                            {portfolioByCategory.map(([label, count]) => (
                                <div
                                    key={label}
                                    className="flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-sm"
                                >
                                    <span>{label}</span>
                                    <Badge variant="outline">
                                        {count} item
                                    </Badge>
                                </div>
                            ))}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <div>
                                <CardTitle>Status Saluran Kontak</CardTitle>
                                <CardDescription>
                                    Diambil dari konfigurasi `.env`
                                    (GITAKARSA_*)
                                </CardDescription>
                            </div>
                            <Button variant="outline" size="sm" asChild>
                                <Link href="/kontak">Halaman Kontak</Link>
                            </Button>
                        </CardHeader>
                        <CardContent className="grid gap-2.5 sm:grid-cols-2">
                            {contactChannels.map((channel) => (
                                <div
                                    key={channel.label}
                                    className="flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-sm"
                                >
                                    <div>
                                        <p className="font-medium">
                                            {channel.label}
                                        </p>
                                        <p className="max-w-[160px] truncate text-xs text-muted-foreground">
                                            {channel.value || 'Belum diisi'}
                                        </p>
                                    </div>
                                    <Badge
                                        variant={
                                            channel.value
                                                ? 'default'
                                                : 'secondary'
                                        }
                                    >
                                        {channel.value ? 'Aktif' : 'Kosong'}
                                    </Badge>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Create / Edit Service Dialog */}
            <Dialog open={formOpen} onOpenChange={setFormOpen}>
                <DialogContent className="sm:max-w-lg">
                    <DialogHeader>
                        <DialogTitle>
                            {editing ? 'Edit Layanan' : 'Tambah Layanan Baru'}
                        </DialogTitle>
                        <DialogDescription>
                            Data layanan akan disimpan ke tabel `services` di
                            database.
                        </DialogDescription>
                    </DialogHeader>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid gap-2">
                            <Label htmlFor="service-name">Nama Layanan</Label>
                            <Input
                                id="service-name"
                                value={form.data.name}
                                onChange={(e) =>
                                    form.setData('name', e.target.value)
                                }
                                placeholder="Contoh: Lighting & Stage Rigging"
                                required
                            />
                            <InputError message={form.errors.name} />
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="grid gap-2">
                                <Label htmlFor="service-slug">
                                    Slug (opsional)
                                </Label>
                                <Input
                                    id="service-slug"
                                    value={form.data.slug}
                                    onChange={(e) =>
                                        form.setData('slug', e.target.value)
                                    }
                                    placeholder="otomatis-dari-nama"
                                />
                                <InputError message={form.errors.slug} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="service-tone">
                                    Tone Visual
                                </Label>
                                <Select
                                    value={form.data.tone}
                                    onValueChange={(value) =>
                                        form.setData(
                                            'tone',
                                            value as ServiceTone,
                                        )
                                    }
                                >
                                    <SelectTrigger id="service-tone">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {toneOptions.map((tone) => (
                                            <SelectItem key={tone} value={tone}>
                                                {toneLabels[tone]}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <InputError message={form.errors.tone} />
                            </div>
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="service-short">
                                Ringkasan Singkat
                            </Label>
                            <Input
                                id="service-short"
                                value={form.data.short}
                                onChange={(e) =>
                                    form.setData('short', e.target.value)
                                }
                                placeholder="Deskripsi 1 kalimat untuk tampilan tabel..."
                                required
                            />
                            <InputError message={form.errors.short} />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="service-description">
                                Deskripsi Lengkap
                            </Label>
                            <textarea
                                id="service-description"
                                rows={3}
                                value={form.data.description}
                                onChange={(e) =>
                                    form.setData('description', e.target.value)
                                }
                                placeholder="Penjelasan detail layanan..."
                                className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
                            />
                            <InputError message={form.errors.description} />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="service-points">
                                Poin Keunggulan (satu per baris)
                            </Label>
                            <textarea
                                id="service-points"
                                rows={3}
                                value={pointsText}
                                onChange={(e) => setPointsText(e.target.value)}
                                placeholder={
                                    'Paket perangkat fleksibel\nDukungan operator on-site'
                                }
                                className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
                            />
                            <InputError message={form.errors.points} />
                        </div>

                        <DialogFooter>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setFormOpen(false)}
                            >
                                Batal
                            </Button>
                            <Button type="submit" disabled={form.processing}>
                                {editing ? 'Simpan Perubahan' : 'Buat Layanan'}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            {/* Delete Confirmation Dialog */}
            <Dialog
                open={deleting !== null}
                onOpenChange={(open) => !open && setDeleting(null)}
            >
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle>Hapus Layanan?</DialogTitle>
                        <DialogDescription>
                            Layanan <strong>{deleting?.name}</strong> akan
                            dihapus permanen dari database.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => setDeleting(null)}
                        >
                            Batal
                        </Button>
                        <Button
                            type="button"
                            variant="destructive"
                            onClick={confirmDelete}
                        >
                            Ya, Hapus
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};
