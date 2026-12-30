# Sharing Buckets

Tigris allows you to share buckets with other users from your organization or
with users from other organizations. This feature allows you to collaborate with
other users and organizations without having to create multiple buckets.

## Sharing to another user in an organization

To share a bucket to another user in your organization, you need to have the
necessary permissions.

If you are the bucket owner, you can share the bucket with other users from your
organization. If you are an admin, you can share any bucket from your
organization with other users in that organization.

To share a bucket with another user in your organization:

- Go to the [Tigris Dashboard](https://console.storage.dev).
- Click on the bucket you want to share.
- Click `More`, then click `Share bucket`.
- Select the users you want to share the bucket with and the role you want to
  assign to them.
- Click on the `Save changes` button.

The roles you can assign to the users are:

- `Read-only`: The user can read the content of the bucket.
- `Read-write`: The user can read and write the content of the bucket, but
  cannot change its configuration.
- `Editor`: The user can read and write content and manage bucket configuration,
  including public access and deletion. Editors cannot manage shares or IAM
  policies.

Once the bucket is shared, the users you shared it with will be able to see it
in their dashboard and access its content based on the role you assigned. The
users will also be able to create access keys for the shared bucket to access
that bucket programmatically.

When the share is revoked, the access keys created by the shared users will no
longer have access to the bucket.

## Sharing with a team

If you have grouped members of your organization into a
[Team](../account-management/teams.md), you can share a bucket with the whole
Team at once instead of adding each user individually.

To share a bucket with a Team:

- Go to the [Tigris Dashboard](https://console.storage.dev).
- Click on the bucket you want to share.
- Click `More`, then click `Share bucket`.
- Select the Team you want to share the bucket with and the role you want to
  assign (`Read-only`, `Read-write`, or `Editor`).
- Click on the `Save changes` button.

Once the bucket is shared, all members of the Team — including members added
later — will be able to see it in their dashboard and access its content based
on the role you assigned. Team members can also create access keys for the
shared bucket to access it programmatically.

When you remove a member from the Team, that member immediately loses access to
the bucket. When you revoke the Team's share entirely, all members lose access.
In both cases, the access keys those users created for the bucket will no longer
work.

## Sharing with your entire organization

You can also share your buckets with your entire organization.

To share a bucket with all users in your organization:

- Go to the [Tigris Dashboard](https://console.storage.dev).
- Click on the bucket you want to share.
- Click `More`, then click `Share bucket`.
- In the `Access` field, select the role you want to assign (`Read-only`,
  `Read-write`, or `Editor`), then select your organization.
- Click on the `Save changes` button.

Once the bucket is shared, all users in the organization will be able to see it
in their dashboard and access its content based on the role you assigned. Users
will also be able to create access keys for the shared bucket to access that
bucket programmatically.

When the share is revoked, the access keys created by other users in your
organization will no longer have access to the bucket.

## Sharing with another organization

Tigris allows you to share a bucket with users from another organization. This
feature is useful when you need to collaborate with users from another
organization. The sharing is limited to access keys from the other organization.

To share a bucket with users from another organization:

- Receive the access key ID (starts with `tid_`) from the user outside your
  organization you want to share the bucket with.
- Go to the [Tigris Dashboard](https://console.storage.dev).
- Click on the bucket you want to share.
- Click `More`, then click `Share bucket`.
- Expand the `External sharing` section.
- Enter the access key (starts with `tid_`) in the text box.
- Click `Add external ID` to add the access key ID to the list. It should have
  the role `External`.
- Click on the `Save changes` button.

Once the bucket is shared, the user from the other organization will be able to
access the bucket using the access key.

### External permissions

An external user (internally referred to as an `ExternalCollaborator`) has a
separate role. It does not inherit Editor bucket-administration permissions. An
external collaborator can work with objects and selected S3 bucket settings, but
cannot update bucket metadata, change bucket ACLs, manage inventory or shares,
or delete the bucket.

<details>
<summary>Full list of permissions</summary>

- Abort multipart uploads (`AbortMultipartUpload`)
- Complete multipart uploads (`CompleteMultipartUpload`)
- Copy or rename objects (`CopyObject`)
- Copy uploaded parts (`UploadPartCopy`)
- Delete multiple objects (`DeleteMultipleObjects`)
- Delete objects (`DeleteObject`)
- Delete object tagging (`DeleteObjectTagging`)
- Get bucket ACL (`GetBucketACL`)
- Get bucket CORS configuration (`GetBucketCors`)
- Get bucket lifecycle configuration (`GetBucketLifecycleConfiguration`)
- Get bucket location (`GetBucketLocation`)
- Get bucket ownership controls (`GetBucketOwnershipControls`)
- Get bucket policy (`GetBucketPolicy`)
- Get bucket policy status (`GetBucketPolicyStatus`)
- Get bucket request payment configuration (`GetBucketRequestPayment`)
- Get bucket tagging (`GetBucketTagging`)
- Get objects (`GetObject`)
- Get object ACL (`GetObjectACL`)
- Get object tagging (`GetObjectTagging`)
- Get or head a specific object version (`GetObjectVersion`)
- Head bucket (`HeadBucket`)
- Head object (`HeadObject`)
- List access keys (`ListAccessKeys`)
- List multipart uploads (`ListMultipartUploads`)
- List object parts (`ListObjectParts`)
- List objects (V1) (`ListObjectsV1`)
- List objects (V2) (`ListObjectsV2`)
- List object versions (`ListObjectVersions`)
- Start new multipart uploads (`NewMultipartUpload`)
- Get bucket accelerate configuration (`GetBucketAccelerateConfiguration`)
- Use POST policy (`PostPolicy`)
- Put bucket CORS configuration (`PutBucketCors`)
- Put bucket lifecycle configuration (`PutBucketLifecycleConfiguration`)
- Put bucket policy (`PutBucketPolicy`)
- Put bucket tagging (`PutBucketTagging`)
- Put objects (`PutObject`)
- Put object ACL (`PutObjectACL`)
- Put object tagging (`PutObjectTagging`)
- Upload parts (`UploadPart`)
- Restore objects (`RestoreObject`)
- Put object lock configuration (`PutObjectLockConfiguration`)

</details>
