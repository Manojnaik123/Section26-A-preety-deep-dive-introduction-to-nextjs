import Link from 'next/link';
import classes from './page.module.css';
import MealsGrid from '@/components/meals/meals-grid';
import { getmeals } from '../../lib/meals';
import { Suspense } from 'react';  // new

export const metadata = {
    title: 'all meals',
    description: 'Delicious meals, shared by a food-loving community',
}

async function Meals() {  // new 
    const meals = await getmeals();
    return (
        <MealsGrid meals={meals}></MealsGrid>
    )
}

export default async function MealsPage() {
    return (
        <>
            <header className={classes.header}>
                <h1>Delicious meals, created {' '}
                    <span className={classes.highlight}>by you</span>
                </h1>
                <p>
                    Choose your secret recepie and cook it yourself. It is easy and fun!
                </p>
                <p className={classes.cta}>
                    <Link href='/meals/share'>
                        Share your fav recepie.
                    </Link>
                </p>
            </header>
            <main className={classes.main}> 
                <Suspense fallback={<p className={classes.loading}>loading data...</p>}> 
                    <Meals />
                </Suspense>
            </main>
        </>
    )
}