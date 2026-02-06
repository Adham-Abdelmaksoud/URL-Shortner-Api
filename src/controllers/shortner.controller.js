const ShortnerService = require('../services/shortner.service')
const validator = require('validator')

class ShortnerController{
    static async shorten(req, res){
        const url = req.body.url;
        try{
            if(!validator.isURL(url)){
                res.status(400).json({message: 'This is not a valid URL!!'});
            }
            else{
                const response = await ShortnerService.shorten(url);
                res.status(201).json(response);
            }
        }
        catch(err){
            console.log(err);
            res.json({message: err.message});
        }
    }

    static async get_url(req, res){
        const short_code = req.params.shortcode;
        try{
            const response = await ShortnerService.get_url(short_code);
            res.status(200).json(response);
        }
        catch(err){
            console.log(err);
            res.status(404).json({message: err.message});
        }
    }

    static async get_all_urls(req, res){
        const response = await ShortnerService.get_all_urls();
        res.json(response);
    }

    static async update_url(req, res){
        const url = req.body.url;
        const short_code = req.params.shortcode;
        try{
            if(!validator.isURL(url)){
                res.status(400).json({message: 'This is not a valid URL!!'});
            }
            else{
                const response = await ShortnerService.update_url(url, short_code);
                res.status(200).json(response);
            }
        }
        catch(err){
            console.log(err);
            res.status(404).json({message: err.message});
        }
    }

    static async delete_url(req, res){
        const short_code = req.params.shortcode;
        try{
            const response = await ShortnerService.delete_url(short_code);
            res.status(204).json(response);
        }
        catch(err){
            console.log(err);
            res.status(404).json({message: err.message});
        }
    }

    static async get_all_urls_stats(req, res){
        const short_code = req.params.shortcode;
        try{
            const response = await ShortnerService.get_all_urls_stats(short_code);
            res.status(200).json(response);
        }
        catch(err){
            console.log(err);
            res.status(404).json({message: err.message});
        }
    }
}

module.exports = ShortnerController;