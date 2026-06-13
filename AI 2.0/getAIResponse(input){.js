async function getAIResponse(input){

    const response = await fetch("https://api.openai.com/v1/chat/completions",{
        method:"POST",
        headers:{
            "Content-Type":"application/json",
            "Authorization":"Bearer YOUR_API_KEY_HERE"
        },
        body:JSON.stringify({
            model:"gpt-4o-mini",
            messages:[
                {role:"system",content:"You are a smart friendly AI assistant."},
                {role:"user",content:input}
            ]
        })
    });

    const data = await response.json();
    return data.choices[0].message.content;
}
