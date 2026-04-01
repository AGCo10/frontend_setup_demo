
export type Task = {
    title: string,
    description: string
}

export const RegexExample = (task: Task) => {

    return (
        <div>
            <h1>The following is the task: {task.title}</h1>
            <h2>The Following is the Description: {task.description}</h2>
        </div>
    );
};