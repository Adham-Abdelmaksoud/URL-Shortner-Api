const UrlModel = require("../models/url.model");
const { nanoid } = require("nanoid");

class ShortnerService{
    static async shorten(url){
        const urlModel = new UrlModel();
        let short_code = null;
        let response = null;
        do{
            short_code = nanoid(6);
            response = await urlModel.get(short_code);
        }
        while(response.length > 0)

        response = await urlModel.add(url, short_code);
        response = await urlModel.get(short_code);

        const result = {
            id: response[0].id,
            url: url,
            shortCode: short_code,
            createdAt: response[0].date_created,
            updatedAt: response[0].date_updated
        }
        return result;
    }

    static async get_url(short_code){
        try{
            const urlModel = new UrlModel();
            const response = await urlModel.get(short_code);
            const result = {
                id: response[0].id,
                url: response[0].url,
                shortCode: short_code,
                createdAt: response[0].date_created,
                updatedAt: response[0].date_updated
            }
            urlModel.increment_access(short_code, response[0].access_cnt+1)
            return result;
        }
        catch(err){
            console.log(err);
            throw new Error('URL for given shortCode does not exist!!');
        }
    }

    static async get_all_urls(){
        const urlModel = new UrlModel();
        const response = await urlModel.getAll();
        return response;
    }

    static async update_url(url, short_code){
        const urlModel = new UrlModel();
        let response = await urlModel.get(short_code);
        if(response.length === 0){
            throw new Error('Shortcode does not exist!!');
        }
        response = await urlModel.update(url, short_code);
        response = await urlModel.get(short_code);
        const result = {
            id: response[0].id,
            url: response[0].url,
            shortCode: short_code,
            createdAt: response[0].date_created,
            updatedAt: response[0].date_updated
        }
        return result;
    }

    static async delete_url(short_code){
        const urlModel = new UrlModel();
        let response = await urlModel.get(short_code);
        if(response.length === 0){
            throw new Error('Shortcode does not exist!!');
        }
        response = await urlModel.delete(short_code);
        return response;
    }

    static async get_all_urls_stats(short_code){
        const urlModel = new UrlModel();
        const response = await urlModel.get(short_code);
        if(response.length === 0){
            throw new Error('Shortcode does not exist!!');
        }
        const result = {
            id: response[0].id,
            url: response[0].url,
            shortCode: response[0].short_code,
            createdAt: response[0].date_created,
            updatedAt: response[0].date_updated,
            accessCount: response[0].access_cnt
        }
        return result;
    }
}

module.exports = ShortnerService;