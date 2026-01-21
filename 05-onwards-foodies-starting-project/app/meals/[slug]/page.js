import { getMeal } from '@/lib/meals';
import classes from './page.module.css';
import Image from 'next/image';
import { notFound } from 'next/navigation';

export async function generateMetadata({ params }) {
    const { slug } = await params;

    const meal = await getMeal(slug);

    if (!meal) {  // here 
        notFound();
    }

    return {
        title: meal.title,
        description: meal.summary,
    }
}

export default async function MealDetailPage({ params }) {
    const { slug } = await params;

    const meal = await getMeal(slug);

    if (!meal) {  // here 
        notFound();
    }

    return (
        <>
            <header className={classes.header}>
                <div className={classes.image}>
                    <Image src={meal.image} alt={meal.title} fill />
                </div>
                <div className={classes.headerText}>
                    <h1>{meal.title}</h1>
                    <p className={classes.creator}>
                        by <a href={`mailto:${meal.creator_email}`}>Name</a>
                    </p>
                    <p className={classes.summary}>{meal.summary}</p>
                </div>

            </header>
            <main>
                <p
                    className={classes.instructions}
                    dangerouslySetInnerHTML={{
                        __html: meal.instructions, // i use '__' instead of '_' 
                    }}
                ></p>
            </main>
        </>
    )
}