import { NextFunction, Request, Response } from "express";
import { Service } from "typedi";

@Service()
export class HelloWorldController {

  public get = (req: Request, res: Response, next: NextFunction) => {
    res.status(200).json({message: "GET:Hello World"})

  }

  public getById = (req: Request, res: Response, next: NextFunction) => {
    const id: string = req.params.id
    res.status(200).json({message: "GET:Hello World", id: id})

  }

  public post = (req: Request, res: Response, next: NextFunction) => {
    const obj = req.body
    res.status(201).json({message: "POST:Hello World", obj: obj})
  }

  public put = (req: Request, res: Response, next: NextFunction) => {
    const obj = req.body
    res.status(200).json({message: "PUT:Hello World", obj: obj})
  }

  public delete = (req: Request, res: Response, next: NextFunction) => {
    const obj = req.body
    res.status(200).json({message: "DELETE:Hello World", obj: obj})
  }

}
