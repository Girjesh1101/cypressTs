import { PostApi } from '../../api/PostApi';
import { Post } from '../../types';

describe('Posts API', () => {
  const postApi = new PostApi();
  let postData: Post;

  before(() => {
    cy.fixture('post').then((data) => {
      postData = data;
    });
  });

  it('GET - should return list of posts', () => {
    postApi.getAllPosts().then((res) => {
      expect(res.status).to.eq(200);
      expect(res.body).to.be.an('array').and.not.be.empty;
      expect(res.body[0]).to.have.all.keys('userId', 'id', 'title', 'body');
    });
  });

  it('GET - should return a single post', () => {
    postApi.getPostById(1).then((res) => {
      expect(res.status).to.eq(200);
      expect(res.body.id).to.eq(1);
    });
  });

  it('GET - should return 404 for non-existing post', () => {
    postApi.getPostById(99999).then((res) => {
      expect(res.status).to.eq(404);
    });
  });

  it('POST - should create a post', () => {
    postApi.createPost(postData).then((res) => {
      expect(res.status).to.eq(201);
      expect(res.body.title).to.eq(postData.title);
      expect(res.body).to.have.property('id');
    });
  });

  it('PUT - should update a post', () => {
    const updated: Post = { ...postData, title: 'Updated title' };
    postApi.updatePost(1, updated).then((res) => {
      expect(res.status).to.eq(200);
      expect(res.body.title).to.eq('Updated title');
    });
  });

  it('DELETE - should delete a post', () => {
    postApi.deletePost(1).then((res) => {
      expect(res.status).to.eq(200);
    });
  });
});
