//Content page for the local host

const Content = () => {

    return (
        <div>
            <h1>Hello from content components!</h1>
            <h2>It is {new Date().toLocaleTimeString()}.</h2>
        </div>
    );

}

export default Content;