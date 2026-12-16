import { Brand, Login } from "../../types/eventHub";





const API_BASE_URL : string = 'https://api.practicesoftwaretesting.com';


describe('Test Brand service', ()=>{

    const loginData: Login = {email: 'customer@practicesoftwaretesting.com', password: 'welcome01'} 
    const brandData: Brand = {
            name: `Automation${Date.now()}`,
            slug: 'Automation'+ Date.now()
        }

    let token: string;


    before(()=>{

        cy.request({
            method: "POST",
            url: `${API_BASE_URL}/users/login`,
            body: loginData
        }).then((res)=>{

            expect(res.status).to.eq(200);
            token = res.body.access_token;
            
        })
    })

    let brandIds: string[] = [];
    // afterEach(()=>{

    //     brandIds.forEach((id)=>{
    //         cy.request({
    //             method: "DELETE",
    //             url: `${API_BASE_URL}/brands/${id}`,
    //             headers: {
    //                 Authorization: `Bearer ${token}`
    //             }
    //         }).then((res)=>{
    //             expect(res.status).to.eq(200);

    //             cy.request({
    //                 method: 'GET',
    //                 url: `${API_BASE_URL}/brands/${id}`,
    //                 failOnStatusCode: false
    //             }).then((getRes)=>{
    //                 expect(getRes.status).to.eq(404);
    //             })
    //         })
    //     })
    // })

    // const brandId : string = '01M9AMZE14MDXKF2QTEVK91R04';

    it('TC01 - Get all Brands name', ()=>{

        cy.request<Brand[]>({
            method: 'GET',
            url: `${API_BASE_URL}/brands`,
             headers: {
                    Authorization: `Bearer ${token}`
                }
        }).then((res)=>{
            expect(res.status).to.eq(200);
            expect(res.body).to.be.an('array')
            expect(res.body.length).to.be.greaterThan(0);

            const firstBrand = res.body[0];
            expect(firstBrand).to.have.property("id").not.empty;
            expect(firstBrand).to.have.property('name').not.empty;
            expect(firstBrand).to.have.property('slug').not.empty;

            cy.log(firstBrand.name)
        })
    })

    it('TC04- POST create brand', ()=>{

        
        cy.request({
            method: 'POST',
            url: `${API_BASE_URL}/brands`,
            body: brandData,
             headers: {
                    Authorization: `Bearer ${token}`
                }
        }).then((res)=>{

            expect(res.status).to.eq(201);
            expect(res.body).to.include({name: brandData.name, slug: brandData.slug});
            brandIds.push(res.body.id);
            
            // Retrive created brand
            cy.request({
                method: 'GET',
                url: `${API_BASE_URL}/brands/${res.body.id}`
            }).then((getRes)=>{
                expect(res.status).to.eq(201);
                expect(res.body).to.include({id: res.body.id, name: brandData.name, slug: brandData.slug}).not.empty;
            });
        })

    })

    it('TC02- GET brand by ID', ()=>{

        cy.request({
             method: 'GET',
            url: `${API_BASE_URL}/brands/${brandIds[0]}`
        }).then((res)=>{

            expect(res.status).to.equal(200);
            expect(res.body).to.include({id: brandIds[0],  name: brandData.name, slug: brandData.slug}).not.empty;
        })
    })

    it('TC03- GET brand by invalid ID', ()=>{

        const invalidId : string ="wrongId";

        cy.request({
             method: 'GET',
            url: `${API_BASE_URL}/brands/${invalidId}`,
            failOnStatusCode: false
        }).then((res)=>{

            expect(res.status).to.equal(404);
            expect(res.body.message).to.equal('Requested item not found');
        })
    })

    it('TC04- Search Brand using name', ()=>{

        const query = {
            q: "Forge"
        } 

        cy.request({
            method: 'GET',
            url: `${API_BASE_URL}/brands/search`,
            qs:  query
        }).then((res)=>{
            expect(res.status).to.eq(200);
            cy.log(JSON.stringify(res.body));
            expect(res.body[0].name).to.include(query.q);
        })
    } )

    

})

964010854