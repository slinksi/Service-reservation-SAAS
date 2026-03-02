import { Head, useForm } from '@inertiajs/react';
import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import { store } from '@/routes/products';
import type { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Create a New Product',
        href: '/products/create',
    },
];

export default function Index() {

    const { data, setData, post, processing, errors } = useForm({
        name: '',
        price: '',
        description: '',
        date: '',
        nombre_de_participants: '',
        langue: '',
        image: null as File | null,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(store.url());
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Create a New Product" />
            <div className='w-full max-w-2xl mx-auto p-4'>
                <form onSubmit={submit} className='space-y-4'>
                    <div className='flex flex-col gap-1.5'>
                        <Label htmlFor="product-name">Product Name:</Label>
                        <Input
                            id="product-name"
                            placeholder='Product name'
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                        />
                        {errors.name && <div className="text-red-500 text-sm">{errors.name}</div>}
                    </div>
                    <div className='flex flex-col gap-1.5'>
                        <Label htmlFor="price">Price:</Label>
                        <Input
                            id="price"
                            type="number"
                            placeholder='Price'
                            value={data.price}
                            onChange={(e) => setData('price', e.target.value)}
                        />
                        {errors.price && <div className="text-red-500 text-sm">{errors.price}</div>}
                    </div>
                    <div className='flex flex-col gap-1.5'>
                        <Label htmlFor="description">Description:</Label>
                        <Textarea
                            id="description"
                            placeholder='Description'
                            value={data.description}
                            onChange={(e) => setData('description', e.target.value)}
                        />
                        {errors.description && <div className="text-red-500 text-sm">{errors.description}</div>}
                    </div>
                    <div className='flex flex-col gap-1.5'>
                        <Label htmlFor="date">Date:</Label>
                        <Input
                            id="date"
                            type="date"
                            placeholder='Date'
                            value={data.date}
                            onChange={(e) => setData('date', e.target.value)}
                        />
                        {errors.date && <div className="text-red-500 text-sm">{errors.date}</div>}
                    </div>
                    <div className='flex flex-col gap-1.5'>
                        <Label htmlFor="nombre-de-participants">Nombre de participants:</Label>
                        <Input
                            id="nombre-de-participants"
                            type="number"
                            placeholder='Nombre de participants'
                            value={data.nombre_de_participants}
                            onChange={(e) => setData('nombre_de_participants', e.target.value)}
                        />
                        {errors.nombre_de_participants && <div className="text-red-500 text-sm">{errors.nombre_de_participants}</div>}
                    </div>
                    <div className='flex flex-col gap-1.5'>
                        <Label htmlFor="langue">Langue:</Label>
                        <Select onValueChange={(value) => setData('langue', value)}>
                            <SelectTrigger className="w-full">
                                <SelectValue placeholder="Langue" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    <SelectItem value="English">English</SelectItem>
                                    <SelectItem value="Francais">Francais</SelectItem>
                                    <SelectItem value="Arabic">Arabic</SelectItem>
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                        {errors.langue && <div className="text-red-500 text-sm">{errors.langue}</div>}
                    </div>
                    <div className='flex flex-col gap-1.5'>
                        <Label htmlFor="image">Image:</Label>
                        <Input
                            id="image"
                            type="file"
                            onChange={(e) => e.target.files && setData('image', e.target.files[0])}
                        />
                        {errors.image && <div className="text-red-500 text-sm">{errors.image}</div>}
                    </div>
                    <Button type='submit' disabled={processing}>
                        {processing ? 'Adding...' : 'Add Product'}
                    </Button>
                </form>
            </div>

        </AppLayout>
    );
}
