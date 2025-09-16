"use client"
import SimpleMDE from "react-simplemde-editor";
import "easymde/dist/easymde.min.css";
import { useForm , Controller } from 
"react-hook-form";
import { Button, Callout, Text, TextField } from '@radix-ui/themes'
import React, { useState } from 'react'
import axios from "axios";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { createIssueSchema } from "@/app/createIssueSchema";

import {z} from "zod"
type IssueForm = z.infer<typeof createIssueSchema>




const NewIssuePage = () => {
  const router = useRouter()
  const {register , control ,handleSubmit , formState :{
    errors
  }} = useForm<IssueForm>({
    resolver:zodResolver(createIssueSchema),
    mode:"onSubmit"
  })
  const [error , setError] = useState('')

  return (
    <div className="max-w-lg space-y-3">
      {error && (
        <Callout.Root>
          <Callout.Text>
            You will need admin privileges to install and access this
            application.
          </Callout.Text>
        </Callout.Root>
      )}
      <form
        className="max-w-lg space-y-3 "
        onSubmit={handleSubmit(async (data) => {
          try {
            await axios.post("/api/issues", data);
            router.push("/issues");
          } catch (error) {
            setError("An unexpected error occured");
          }
        })}
      >
        <TextField.Root placeholder="Title" {...register("title")}>
         
        </TextField.Root>
        {errors.title && (<Text color="red">{errors.title.message}</Text>) }
        <Controller
          name="description"
          control={control}
          render={({ field }) => (
            <SimpleMDE placeholder="Description" {...field} />
          )}
        />
        {errors.description && (
  <Text color="red" size="2">
    {errors.description.message}
  </Text>)}

        <Button>Submit New issue</Button>
      </form>
    </div>
  );
}

export default NewIssuePage