export function findTopStudent(data) 
{
    if (data.length === 0) return null;
    const top = data.reduce((max, student) =>
        student.score > max.score ? student : max
    );
    return top.name;
}
