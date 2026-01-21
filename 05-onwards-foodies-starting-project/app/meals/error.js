'use client';

const Error = ({ error }) => {
    return (
        <main className="error"> {/* erro class from global.css */}
            <h1> An error occured!</h1>
            <p>{error.message}</p>
        </main>
    );
}

export default Error;